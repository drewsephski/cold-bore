import * as T from "three";
import { weapons } from "./arsenal.js";

// [time, cant, forward travel, side travel, pitch] in local camera space.
// The mag well stays exposed until the seat, then the support hand recovers.
const reloads = [
  [
    [0, 0, 0, 0, 0],
    [0.18, 0.56, 0.06, -0.035, 0.12],
    [0.34, 1, 0.21, -0.046, 0.26],
    [0.56, 0.93, 0.18, -0.03, 0.24],
    [0.7, 0.76, 0.14, -0.021, 0.18],
    [0.74, 0.82, 0.117, -0.028, 0.22],
    [0.87, 0.31, 0.05, -0.02, 0.09],
    [1, 0, 0, 0, 0],
  ],
  [
    [0, 0, 0, 0, 0],
    [0.15, 0.22, 0.06, -0.06, 0.23],
    [0.38, 0.58, 0.119, -0.122, 0.51],
    [0.66, 0.5, 0.1, -0.08, 0.34],
    [0.7, 0.55, 0.097, -0.082, 0.44],
    [0.84, 0.24, 0.15, -0.037, 0.28],
    [1, 0, 0, 0, 0],
  ],
  [
    [0, 0, 0, 0, 0],
    [0.21, 0.86, 0.192, -0.077, 0.04],
    [0.39, 1.13, 0.24, -0.093, 0.12],
    [0.53, 1, 0.21, -0.065, 0.17],
    [0.67, 0.94, 0.214, -0.052, 0.09],
    [0.71, 1, 0.18, -0.042, 0.11],
    [0.86, 0.21, 0.081, -0.028, -0.04],
    [1, 0, 0, 0, 0],
  ],
  [
    [0, 0, 0, 0, 0],
    [0.18, 0.77, 0.144, -0.033, 0.09],
    [0.32, 0.92, 0.162, -0.058, 0.19],
    [0.49, 0.79, 0.191, -0.02, 0.09],
    [0.6, 1.08, 0.214, -0.071, 0.03],
    [0.71, 0.82, 0.146, -0.047, 0.17],
    [0.84, 0.62, 0.16, -0.012, 0.08],
    [1, 0, 0, 0, 0],
  ],
];
export function handling(p) {
  const w = weapons[p.weapon],
    frames = reloads[p.weapon];
  const t = p.reload
    ? T.MathUtils.clamp(1 - p.reload / (p.reloadLength || w.reload), 0, 1)
    : 0;
  const j = Math.max(
    1,
    frames.findIndex((k) => k[0] >= t),
  );
  const a = frames[j - 1],
    b = frames[j];
  const u = T.MathUtils.smootherstep(t, a[0], b[0]);
  const at = (k) => T.MathUtils.lerp(a[k], b[k], u);
  const rise = p.draw ? 1 - p.draw / w.draw : 1;
  const settle = Math.sin(rise * Math.PI * 1.6) * Math.sin(rise * Math.PI);
  const elapsed = p.cool ? w.interval - p.cool : 0;
  const echo = Math.sin(elapsed * 35) * Math.exp(-elapsed * 13) * w.recoil;
  return {
    cant: at(1),
    push: at(2),
    lateral: at(3),
    tilt: at(4),
    settle,
    echo,
  };
}
function decal(text, sub) {
  const sheet = document.createElement("canvas");
  sheet.width = 512;
  sheet.height = 128;
  const ctx = sheet.getContext("2d");
  ctx.fillStyle = "#ddd8c6";
  ctx.font = "bold 57px monospace";
  ctx.fillText(text, 14, 56);
  ctx.font = "31px monospace";
  ctx.fillStyle = "#adaea4";
  ctx.fillText(sub, 15, 105);
  for (let i = 0; i < 19; i++)
    ctx.fillRect(405 + 5 * i, 15, i % 3 === 1 ? 4 : 2, 87);
  const texture = new T.CanvasTexture(sheet);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return new T.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    opacity: 0.77,
  });
}
const marks = [];
let ring;
export function engraving(group, slot) {
  const label = (marks[slot] ??= decal(
    ["CB   /   A15", "CB   /   P9", "CB   /   M24", "CB   /   D10"][slot],
    "SIERRA   060-41" + slot,
  ));
  const [x, y, z, length] = [
    [0.0461, 0.024, -0.17, 0.096],
    [0.032, 0.013, -0.149, 0.077],
    [0.0426, 0.045, -0.259, 0.091],
    [0.0464, 0.027, -0.202, 0.097],
  ][slot];
  const plate = new T.Mesh(new T.PlaneGeometry(length, length * 0.25), label);
  plate.position.set(-x, y, z);
  plate.rotation.y = -Math.PI / 2;
  group.add(plate);
  if (slot !== 2) return;
  if (!ring) {
    const sheet = document.createElement("canvas");
    sheet.width = 1024;
    sheet.height = 128;
    const c = sheet.getContext("2d");
    c.textAlign = "center";
    c.font = "bold 51px monospace";
    c.fillStyle = "#d5d1bd";
    for (let i = 0; i < 60; i++) {
      const u = ((i + 0.5) * 1024) / 60;
      c.fillRect(u - 1, 5, i % 5 === 0 ? 5 : 2, i % 5 === 0 ? 45 : 20);
      if (i % 5 === 0) c.fillText(String(i / 5), u, 107);
    }
    const tex = new T.CanvasTexture(sheet);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    ring = new T.Mesh(
      new T.CylinderGeometry(0.0483, 0.0483, 0.031, 56, 1, true),
      new T.MeshStandardMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
      }),
    );
  }
  const dial = ring.clone();
  dial.position.set(0, 0.229, -0.309);
  group.add(dial);
  const cap = ring.clone();
  cap.position.set(-0.072, 0.16, -0.309);
  cap.rotation.z = Math.PI / 2;
  group.add(cap);
}

// Shared alpha mask and fixed sprite pool keep rapid shots allocation-free.
export class Haze {
  constructor() {
    const a = document.createElement("canvas");
    a.width = a.height = 128;
    const c = a.getContext("2d"),
      g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#ffffffad");
    g.addColorStop(0.37, "#ffffff69");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
    const map = new T.CanvasTexture(a);
    this.pool = Array.from(
      { length: 12 },
      () =>
        new T.Sprite(
          new T.SpriteMaterial({
            map,
            transparent: true,
            depthWrite: false,
            color: 0xc1cbd2,
          }),
        ),
    );
    this.next = 0;
  }
  puff(scene, e, cam, local) {
    const d = [0.94, 0.49, 1.49, 0.82][e.slot];
    for (let i = 0; i < 3; i++) {
      const m = this.pool[this.next++ % this.pool.length];
      m.position.set(e.x, e.y, e.z);
      if (local)
        m.position.add(
          new T.Vector3(0.09, -0.067, -d).applyQuaternion(cam.quaternion),
        );
      m.userData.life = 0;
      m.userData.i = i;
      m.material.opacity = 0.18;
      scene.add(m);
    }
  }
  frame(dt) {
    for (const m of this.pool)
      if (m.parent) {
        const s = m.userData,
          t = (s.life += dt);
        if (t > 0.52) {
          m.removeFromParent();
          continue;
        }
        m.position.y += dt * (0.16 + 0.15 * s.i);
        m.position.x += dt * (s.i - 1) * 0.19;
        m.scale.setScalar(0.046 + t * (0.58 + 0.27 * s.i));
        m.material.opacity = 0.19 * (1 - t / 0.52) ** 2;
      }
  }
  clear() {
    for (const m of this.pool) m.removeFromParent();
  }
}
