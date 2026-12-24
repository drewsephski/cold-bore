import * as T from "three";
import { arena } from "./scene.js";
import { gun, soldier, part } from "./models.js";
import { aim, eye, clamp, distance } from "./game.js";
import { vault, exit, cover } from "./maps.js";
const hot = "#ff793d",
  ice = "#c5f6fc",
  cream = "#f6f6ed";
const mix = (a, b, f) => a + (b - a) * f;
export class View {
  constructor() {
    this.renderer = new T.WebGLRenderer({
      canvas: document.querySelector("#world"),
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.autoClear = false;
    this.slow = 0;
    this.limit = 2050;
    this.cam = new T.PerspectiveCamera(68, 1, 0.04, 630);
    this.hud = document.querySelector("#hud");
    this.ctx = this.hud.getContext("2d");
    this.overlay = new T.Scene();
    this.gunCam = new T.PerspectiveCamera(58, 1, 0.01, 8);
    this.weapon = gun();
    const light = new T.DirectionalLight(0xffefd1, 2.5);
    light.position.set(-2, 4, -2);
    this.overlay.add(
      this.weapon,
      new T.HemisphereLight(0xe5f6ff, 0x7c898d, 1.75),
      light,
    );
    this.levels = {};
    this.actor = soldier();
    this.flying = [];
    this.zoom = 0;
    this.hurt = 0;
    this.hit = 0;
    this.flash = 0;
    this.resize();
  }
  resize() {
    const w = innerWidth,
      h = innerHeight,
      pixel = Math.min(devicePixelRatio, 1.6, 2050 / w);
    this.renderer.setPixelRatio(Math.min(pixel, this.limit / w));
    this.renderer.setSize(w, h, false);
    this.hud.width = w * pixel;
    this.hud.height = h * pixel;
    this.ctx.setTransform(pixel, 0, 0, pixel, 0, 0);
    for (const c of [this.cam, this.gunCam]) {
      c.aspect = w / h;
      c.updateProjectionMatrix();
    }
  }
  load(mode) {
    for (const o of this.flying) o.removeFromParent();
    this.scene = this.levels[mode] ??= arena(mode);
    this.flying = [];
    this.scene.add(this.actor);
    this.zoom = this.hit = this.hurt = this.flash = 0;
  }
  effect(e, id) {
    if (e.type === "fire") {
      if (e.id === id) this.flash = 0.075;
      return;
    }
    if (!["dust", "blood"].includes(e.type)) return;
    const blood = e.type === "blood";
    if (blood) {
      if (id === e.id) this.hit = 0.3;
      else this.hurt = 0.75;
    }
    for (let i = 0; i < 22; i++) {
      const size = Math.random() * 0.064 + 0.018;
      const o = part(
        this.scene,
        blood ? 0x901204 : 0xc2b9a0,
        e.x,
        e.y,
        e.z,
        size,
        size * 0.71,
        size,
      );
      o.userData = {
        v: new T.Vector3(
          Math.random() - 0.5,
          Math.random() - 0.25,
          Math.random() - 0.5,
        ).multiplyScalar(5),
        life: 0.45 + Math.random() * 0.4,
      };
      this.flying.push(o);
    }
  }
  draw(g, id, input, delta) {
    const p = g.players[id],
      q = g.players[1 - id],
      w = innerWidth,
      h = innerHeight;
    if (delta > 0.06 && this.limit > 740) {
      if (++this.slow >= 5) {
        this.slow = 0;
        this.limit = Math.max(740, this.renderer.domElement.width * 0.72);
        this.resize();
      }
    } else this.slow = 0;
    const live = g.phase === "live",
      heist = g.mode === "heist",
      me = g.robber === id;
    const t = g.time,
      rate = 1 - Math.exp(-delta * 18);
    const scoped =
      input.scope &&
      !p.reload &&
      (live || (g.phase === "result" && g.timer > 3.3)) &&
      p.hp > 0;
    this.zoom = mix(this.zoom, scoped ? 1 : 0, rate);
    const z = this.zoom,
      cam = this.cam;
    const a = aim({ ...p, yaw: input.yaw, pitch: input.pitch }, t);
    cam.fov = mix(68, 9.6, z);
    cam.updateProjectionMatrix();
    const bob = Math.min(1, p.speed / 3) * (1 - z);
    cam.position.set(p.x, eye(p) + bob * Math.sin(13 * t) * 0.013, p.z);
    cam.rotation.set(
      a.pitch - (p.hp ? 0 : 0.18),
      -a.yaw,
      p.hp ? 0 : 0.26,
      "YXZ",
    );
    cam.updateMatrixWorld();
    const actor = this.actor,
      { upper, legs, flame, bag } = actor.userData;
    actor.position.set(q.x, 0, q.z);
    actor.rotation.set(
      0,
      -q.yaw,
      q.hp ? 0 : 1.46 * Math.min(1, (4 - g.timer) * 2.5),
      "YXZ",
    );
    upper.position.y = q.low ? -0.6 : 0;
    bag.visible = heist && !me && g.loot;
    legs.forEach((m, j) => {
      m.scale.y = q.low ? 0.42 : 1;
      m.position.y = q.low ? 0.35 : 0.84;
      m.rotation.x =
        (j ? 1 : -1) * Math.sin(t * 11) * Math.min(0.65, q.speed * 0.14);
    });
    const front =
      Math.cos(q.yaw) * (p.z - q.z) * -1 + Math.sin(q.yaw) * (p.x - q.x);
    const glint = q.scope > 0.65 && front > distance(p, q) * 0.84 && q.hp > 0;
    flame.visible = glint || q.cool > 1.43;
    flame.scale.setScalar(q.cool > 1.43 ? 0.2 : 0.06);
    const snow = this.scene.userData.snow;
    if (snow) snow.position.y = -((t * 1.24) % 19);
    this.flying = this.flying.filter((o) => {
      const a = o.userData;
      a.v.y -= delta * 9.81;
      o.position.addScaledVector(a.v, delta);
      o.rotation.x += delta * 4;
      if ((a.life -= delta) > 0 && o.position.y > 0) return true;
      o.removeFromParent();
      return false;
    });
    this.renderer.clear();
    this.renderer.render(this.scene, cam);
    if (z < 0.88 && p.hp) {
      const gun = this.weapon;
      gun.position.set(
        0.24 * (1 - z) + Math.sin(t * 6.5) * 0.013 * bob,
        -0.303 +
          z * 0.143 +
          bob * Math.cos(t * 13) * 0.009 -
          (p.reload ? 0.19 : 0),
        -0.415 + p.kick * 1.6,
      );
      gun.rotation.set(
        0.055 + p.kick * 1.9,
        -0.015 + 0.135 * (1 - z),
        -0.06 - (p.reload ? 0.65 : 0),
      );
      gun.userData.bolt.position.z =
        Math.max(0, 1 - Math.abs(p.cool - 0.83) * 3) * 0.11;
      this.renderer.clearDepth();
      this.renderer.render(this.overlay, this.gunCam);
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);
    const rect = (x, y, width, height, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, width, height);
    };
    function text(
      s,
      x,
      y,
      size = 13,
      color = cream,
      align = "center",
      font = "monospace",
    ) {
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.font = "bold " + size + "px " + font;
      ctx.fillText(s, x, y);
    }
    function line(x, y, a, b, c, l = 1) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(a, b);
      ctx.strokeStyle = c;
      ctx.lineWidth = l;
      ctx.stroke();
    }
    const cx = w / 2,
      cy = h / 2;
    function spot(x, y, z) {
      const v = new T.Vector3(x, y, z).project(cam);
      return { x: cx * (1 + v.x), y: cy * (1 - v.y), ok: v.z > 0 && v.z < 1 };
    }
    const shade = ctx.createRadialGradient(cx, cy, h * 0.21, cx, cy, w * 0.61);
    shade.addColorStop(0, "transparent");
    shade.addColorStop(1, this.hurt ? "#b51200ed" : "#000a");
    rect(0, 0, w, h, shade);
    if (glint) {
      const v = spot(q.x, eye(q), q.z);
      if (
        v.ok &&
        cover(g.mode, cam.position, {
          x: q.x - p.x,
          y: eye(q) - eye(p),
          z: q.z - p.z,
        }) === Infinity
      ) {
        const r = (9 + z * 6) * (1 + 0.18 * Math.sin(t * 10));
        const light = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, r);
        light.addColorStop(0, "#fff");
        light.addColorStop(0.17, "#ffdc85dd");
        light.addColorStop(1, "#ff872300");
        rect(v.x - r, v.y - r, 2 * r, 2 * r, light);
        line(v.x - r, v.y, v.x + r, v.y, "#fff6");
      }
    }
    ctx.save();
    ctx.translate(cx, cy);
    if (z > 0.68) {
      const r = Math.min(cx, cy) * 0.914;
      ctx.beginPath();
      ctx.rect(-cx, -cy, w, h);
      ctx.arc(0, 0, r, 0, Math.PI * 2, true);
      ctx.fillStyle = "#020406";
      ctx.fill("evenodd");
      const glass = ctx.createRadialGradient(0, 0, r * 0.68, 0, 0, r);
      glass.addColorStop(0, "#31566208");
      glass.addColorStop(0.85, "#0f232947");
      glass.addColorStop(1, "#000d");
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = glass;
      ctx.fill();
      ctx.strokeStyle = "#202a2c";
      ctx.lineWidth = 5;
      ctx.stroke();
      const step = (h / (2 * Math.tan((cam.fov * Math.PI) / 360))) * 0.001;
      const ink = "#0b1113";
      for (let j = 0; j < 4; j++) {
        line(0, 2, 0, r, ink, 1);
        if (j !== 2) line(0, r * 0.6, 0, r, ink, 4);
        for (let i = 1; i <= 20; i++) {
          let s = i % 5 ? 2 : 5;
          line(-s, i * step, s, i * step, ink, 1);
        }
        ctx.rotate(Math.PI / 2);
      }
      rect(-1.2, -1.2, 2.4, 2.4, "#fd310d");
      text("8×   /   MRAD", 0, r * 0.76, 12, cream);
    } else if (live) {
      for (let i = 0; i < 4; i++) {
        line(0, 6, 0, 13, "#0008", 3);
        line(0, 6, 0, 13, cream, 1.4);
        ctx.rotate(Math.PI / 2);
      }
    }
    if (this.hit > 0) {
      ctx.rotate(Math.PI / 4);
      for (let j = 0; j < 4; j++) {
        line(0, 7, 0, 17, hot, 2.4);
        ctx.rotate(Math.PI / 2);
      }
    }
    ctx.restore();
    if (this.flash > 0)
      rect(0, 0, w, h, "rgba(255,211,128," + this.flash * 1.7 + ")");
    for (const k of ["flash", "hit", "hurt"])
      this[k] = Math.max(0, this[k] - delta);
    const sec = Math.max(0, Math.ceil(g.timer));
    const clock =
      String(Math.floor(sec / 60)).padStart(2, "0") +
      ":" +
      String(sec % 60).padStart(2, "0");
    ctx.shadowColor = "#000b";
    ctx.shadowBlur = 4;
    rect(cx - 115, 19, 230, 45, "#060c10ca");
    text(g.scores[id], cx - 88, 50, 23, ice);
    text(g.scores[1 - id], cx + 88, 50, 23, hot);
    text(live ? clock : "ROUND " + g.round, cx, 48, 18);
    text("FIRST TO 3", cx, 82, 11);
    const role = heist ? (me ? "ROBBER" : "HUNTER") : "SNIPER DUEL";
    const goal = heist
      ? me
        ? g.loot
          ? "Get to the exit"
          : "Crack the vault"
        : g.loot
          ? "Stop the escape"
          : "Defend the vault"
      : "Eliminate the other sniper";
    text(role, 32, 43, 14, hot, "left");
    text(goal, 32, 65, 15, cream, "left", "Arial");
    if (heist && live) {
      const obj = g.loot ? exit : vault,
        v = spot(obj.x, 1.45, obj.z),
        dist = distance(obj, p);
      if (!scoped && dist > 2.65) {
        const l = clamp(v.x, 70, w - 70),
          u = clamp(v.y, 110, h - 115);
        const rel = Math.atan2(obj.x - p.x, p.z - obj.z) - input.yaw;
        const x = v.ok ? l : Math.sin(rel) > 0 ? w - 73 : 73,
          y = v.ok ? u : cy;
        rect(x - 52, y - 15, 104, 25, "#081217d9");
        text(
          (g.loot ? "EXIT " : "VAULT ") + Math.round(dist) + " m",
          x,
          y + 2,
          12,
          hot,
        );
        text(
          v.ok && x === v.x ? "◇" : Math.sin(rel) > 0 ? "›" : "‹",
          x,
          y - 18,
          22,
          hot,
        );
      } else if (me && dist <= 2.65) {
        rect(cx - 132, cy + 50, 264, 35, "#0c1216ce");
        text(
          g.loot ? "HOLD E  /  EXTRACT" : "HOLD E  /  OPEN VAULT",
          cx,
          cy + 72,
          14,
        );
        rect(cx - 132, cy + 85, 264 * g.progress, 4, hot);
      }
      if (!me && g.progress)
        text(
          g.loot ? "EXTRACTION IN PROGRESS" : "VAULT BREACH",
          cx,
          112,
          15,
          hot,
        );
    }
    text("+ " + p.hp, 32, h - 55, 23, cream, "left");
    text(
      p.winded ? "EXHAUSTED" : p.steady ? "BREATH HELD" : "STAMINA",
      32,
      h - 33,
      11,
      p.winded ? hot : cream,
      "left",
    );
    rect(32, h - 24, 140, 4, "#ffffff44");
    rect(32, h - 24, p.stamina * 1.4, 4, p.winded ? hot : ice);
    text("M-24   /   7.62", w - 32, h - 65, 12, cream, "right");
    text(
      "0" + p.ammo + "  /  " + String(p.spare).padStart(2, "0"),
      w - 32,
      h - 30,
      24,
      p.ammo ? cream : hot,
      "right",
    );
    if (live) {
      const msg = p.reload
        ? "RELOADING"
        : !p.ammo
          ? "R   RELOAD"
          : p.cool
            ? "CYCLING BOLT"
            : scoped && !p.steady
              ? "SHIFT   STEADY"
              : !scoped && g.timer > (heist ? 142 : 112)
                ? "RMB   SCOPE      LMB   FIRE      SHIFT   SPRINT"
                : "";
      text(msg, cx, h - 33, 12);
    } else if (g.phase === "ready" || (g.phase === "result" && g.timer < 3.3)) {
      rect(0, cy - 72, w, 144, "#050e13ba");
      text(
        g.phase === "ready"
          ? role + "    /    " + Math.max(1, sec)
          : g.winner === -1
            ? "DRAW"
            : g.winner === id
              ? "ROUND WON"
              : "ROUND LOST",
        cx,
        cy + 3,
        Math.min(40, w * 0.052),
        cream,
        "center",
        "Arial",
      );
      text(
        g.phase === "ready" ? goal : g.reason.toUpperCase(),
        cx,
        cy + 35,
        16,
        hot,
      );
    }
    ctx.shadowBlur = 0;
  }
}
