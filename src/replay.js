import { gravity, clamp } from "./game.js";
import { weapons } from "./arsenal.js";
import { cover, floorY } from "./maps.js";
import * as T from "three";
// Actual shot endpoints plus the ballistic sag relative to their chord.
export function sample(shot, u) {
  const { origin: a, impact: b, flight } = shot;
  return new T.Vector3(
    a.x + (b.x - a.x) * u,
    a.y + (b.y - a.y) * u + gravity * 0.5 * flight * flight * u * (1 - u),
    a.z + (b.z - a.z) * u,
  );
}
export function playback(g) {
  const s = g.replay,
    elapsed = 4 - g.timer - 0.12;
  if (!s || g.phase !== "result" || elapsed < 0 || elapsed > 2.48) return null;
  const time = elapsed / 2.48;
  const intro = elapsed < 0.59;
  const u = 1 - (1 - clamp((elapsed - 0.59) / 1.15, 0, 1)) ** 1.8;
  const victim = g.players[s.victim ?? 1 - s.id],
    from = s.from;
  const blend = (k) => from[k] + (victim[k] - from[k]) * u;
  const target = {
    ...victim,
    x: blend("x"),
    z: blend("z"),
    walk: blend("walk"),
    hp: u < 1 ? 100 : 0,
    hitAt: u < 1 ? -10 : 1.74,
    low: u < 0.5 ? from.low : victim.low,
  };
  const fall = clamp((elapsed - 1.74) / 0.68, 0, 1);
  return {
    time,
    intro,
    elapsed,
    u,
    target,
    fall: fall * fall * (3 - 2 * fall),
    point: sample(s, u),
  };
}
export class Director {
  constructor() {
    this.trail = new T.Mesh(
      new T.CylinderGeometry(0.008, 0.001, 1, 7),
      new T.MeshBasicMaterial({
        color: 0xffc45a,
        transparent: true,
        opacity: 0.87,
      }),
    );
    this.round = new T.Mesh(
      new T.SphereGeometry(1, 14, 10),
      new T.MeshStandardMaterial({
        color: 0xefad67,
        metalness: 0.63,
        roughness: 0.23,
        emissive: 0x652400,
      }),
    );
  }
  stage(scene, cam, g, r) {
    const s = g.replay;
    const axis = sample(s, 1).sub(sample(s, 0)),
      dist = axis.length();
    axis.normalize();
    const right = new T.Vector3(-axis.z, 0, axis.x).normalize();
    const side = (g.round + s.id + s.slot) % 2 ? 1 : -1;
    right.multiplyScalar(side);
    const v = r.point;
    if (r.intro && r.shooter) {
      this.clear();
      const p = r.shooter;
      const focus = new T.Vector3(
        p.x,
        floorY(p.x, p.z, g.map) + (p.low ? 0.93 : 1.45),
        p.z,
      );
      const arm = axis
        .clone()
        .multiplyScalar(-1.8 + r.elapsed)
        .addScaledVector(right, 0.89);
      arm.y = 0.38;
      cam.position
        .copy(focus)
        .addScaledVector(
          arm,
          Math.min(1, cover(g.mode, focus, arm, 0, g) * 0.9),
        );
      cam.fov = 46;
      cam.lookAt(focus.addScaledVector(axis, 1.45));
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      return;
    }
    const len = Math.min(1.6, dist * r.u);
    this.trail.visible = this.round.visible = r.u < 1;
    this.trail.position.copy(v).addScaledVector(axis, -len / 2);
    this.trail.scale.y = len;
    this.trail.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), axis);
    this.round.position.copy(v);
    this.round.scale.set(0.017, 0.017, 0.052);
    this.round.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), axis);
    scene.add(this.trail, this.round);
    const close = clamp(1 - ((1 - r.u) * dist) / 5, 0, 1);
    const arm = new T.Vector3().copy(axis).multiplyScalar(-0.66 - 1.9 * close);
    arm.addScaledVector(right, 0.21 + 0.56 * close + 0.47 * r.fall);
    arm.y += 0.105 + 0.36 * close + 0.29 * r.fall;
    const limit = cover(g.mode, v, arm, 0, g);
    cam.position.copy(v).addScaledVector(arm, Math.min(1, limit * 0.88));
    cam.position.y = Math.max(
      floorY(cam.position.x, cam.position.z, g.map) + 0.24,
      cam.position.y,
    );
    const focus = v.clone().addScaledVector(axis, 1.55 * (1 - close));
    focus.y -= close * (0.15 + 0.66 * r.fall);
    cam.fov = 39;
    cam.lookAt(focus);
    cam.rotateZ(-0.065 * (1 - r.time));
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
  clear() {
    this.round.removeFromParent();
    this.trail.removeFromParent();
  }
  caption(ctx, w, h, g, r, id) {
    const s = g.replay,
      bar = h * 0.098;
    ctx.fillStyle = "#060b10";
    ctx.fillRect(0, 0, w, bar);
    ctx.fillRect(0, h - bar, w, bar);
    ctx.textAlign = "left";
    ctx.fillStyle = "#ff7841";
    ctx.font = "bold 13px monospace";
    ctx.fillText(
      "●  SHOT REPLAY     /     " + (s.id === id ? "YOUR SHOT" : "OPPONENT"),
      w * 0.05,
      bar * 0.6,
    );
    ctx.fillStyle = "white";
    ctx.font = "bold 16px monospace";
    ctx.fillText(
      weapons[s.slot].name.toUpperCase() +
        "    /    " +
        s.zone.toUpperCase() +
        "    /    " +
        s.meters +
        " m    /    " +
        Math.round(s.flight * 1000) +
        " ms    /    " +
        s.damage +
        " DMG",
      w * 0.05,
      h - bar * 0.4,
    );
    ctx.textAlign = "right";
    ctx.font = "bold 12px monospace";
    ctx.fillText("ENTER   SKIP", w * 0.95, bar * 0.6);
    ctx.fillStyle = "#ff7841";
    ctx.fillRect(0, h - bar, w * r.time, 2);
  }
}
