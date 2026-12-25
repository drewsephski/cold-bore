import {
  Lens,
  magnifications,
  reticles,
  magnifiedFov,
  Pacing,
  rim,
  probe,
} from "./optics.js";
import { formats, mapsList, rivalScore, team } from "./rules.js";
import { Tape } from "./tape.js";
import { weapons, sniper } from "./arsenal.js";
import { playback, Director } from "./replay.js";
import { handling, Haze } from "./handling.js";
import * as T from "three";
import { arena } from "./scene.js";
import {
  handleWeapon,
  cylinder,
  firearm,
  soldier,
  part,
  pose,
} from "./models.js";
import { aim, eye, clamp, distance } from "./game.js";
import { vault, exit, cover, doors, floorY } from "./maps.js";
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
    this.haze = new Haze();
    this.renderer.autoClear = false;
    this.renderer.info.autoReset = false;
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.lens = new Lens();
    this.pacing = new Pacing(1);
    this.zoomIndex = 1;
    this.reticle = 0;
    this.slow = 0;
    this.limit = 2050;
    this.cam = new T.PerspectiveCamera(68, 1, 0.04, 630);
    this.hud = document.querySelector("#hud");
    this.ctx = this.hud.getContext("2d");
    this.overlay = new T.Scene();
    this.gunCam = new T.PerspectiveCamera(58, 1, 0.01, 8);
    this.guns = weapons.map((_, i) => firearm(i));
    this.director = new Director();
    const light = new T.DirectionalLight(0xffefd1, 2.5);
    light.position.set(-2, 4, -2);
    this.key = light;
    this.overlay.add(
      ...this.guns,
      new T.HemisphereLight(0xe5f6ff, 0x7c898d, 1.75),
      light,
    );
    this.levels = {};
    this.actor = soldier();
    this.actors = [this.actor];
    this.shooter = soldier();
    this.tape = new Tape();
    this.flying = [];
    this.zoom = 0;
    this.hurt = 0;
    this.hit = 0;
    this.flash = 0;
    this.quality = 1;
    this.fov = 68;
    this.haze.clear();
    this.marks = [];

    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    this.overlay.add(new T.DirectionalLight(0xb9e3ff, 1.4));
    this.overlay.children.at(-1).position.set(2, 0.2, 2);
    this.cameraFeed = new T.PerspectiveCamera(
      80,
      innerWidth / innerHeight,
      0.12,
      150,
    );
    this.cameraFeed.position.set(0, 8, 27);
    this.cameraFeed.lookAt(0, 0.3, -6);
    this.resize();
  }
  resize() {
    const w = innerWidth,
      h = innerHeight,
      pixel = Math.min(devicePixelRatio, 1.7, 2560 / w);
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
  configure(settings) {
    for (const gun of this.guns)
      gun.traverse((o) => {
        if (!o.isMesh || !o.material?.color) return;
        if (
          !o.userData.sleeve &&
          [0x4c5044, 0x4a5146].includes(o.material.color.getHex())
        ) {
          o.userData.sleeve = true;
          o.material = o.material.clone();
        }
        if (o.userData.sleeve)
          o.material.color.setHex(
            [
              o.material.name === "camo" ? 0xe9e5dc : 0x4c5044,
              0xc5cfd2,
              0x1e2226,
            ][settings.skin],
          );
      });
    this.fov = settings.fov;
    this.auto = settings.quality === 4;
    this.quality = this.auto ? 1 : settings.quality;
    this.pressure = this.spareFrames = 0;
    this.minimal = settings.minimal;
    this.zoomIndex = settings.zoomIndex ?? 1;
    this.reticle = settings.reticle ?? 0;
    this.metrics = settings.metrics;
    this.large = settings.large;
    this.reduced = settings.reduced;
    this.cycle = settings.cycle;
    this.pacing = new Pacing(this.quality);
    this.limit = this.pacing.cap;
    this.overlay.environment = this.quality ? probe() : null;
    this.overlay.environmentIntensity = 0.69;
    this.renderer.shadowMap.enabled = this.quality > 0;
    this.resize();
  }
  resetEffects() {
    for (const mark of this.marks) mark.removeFromParent();
    this.haze.clear();
    this.marks = [];
  }
  load(mode, map = 0, wings = false) {
    this.resetEffects();
    this.shellDelay = 0;
    this.lastRound = 0;
    this.lastYaw = null;
    this.inertia = 0;
    for (const o of this.flying) o.removeFromParent();
    this.map = map;
    this.scene = this.levels[mode + map + wings] ??= arena(mode, map, wings);
    this.flying = [];
    this.tape = new Tape();
    this.shooter.visible = false;
    this.scene.add(...this.actors, this.shooter);
    this.ray = null;
    this.zoom = this.hit = this.hurt = this.flash = 0;
  }
  eject() {
    const shell = cylinder(this.scene, 0xd4a255, 0, 0, 0, 0.006, 0.038);
    shell.position
      .copy(this.cam.position)
      .add(
        new T.Vector3(0.23, -0.135, -0.38).applyQuaternion(this.cam.quaternion),
      );
    shell.userData = {
      v: new T.Vector3(1.7, 1.33, -0.65).applyQuaternion(this.cam.quaternion),
      life: 1.4,
      shell: true,
    };
    this.flying.push(shell);
  }
  effect(e, id) {
    if (e.type === "fire") {
      if (this.quality && Number.isFinite(e.x))
        this.haze.puff(this.scene, e, this.cam, e.id === id);
      if (e.id === id) {
        this.flash = 0.075;
        if (e.slot === sniper) this.shellDelay = 0.63;
        else this.eject();
      }
      return;
    }
    if (!["dust", "blood", "shatter"].includes(e.type)) return;
    const mark = part(
      this.scene,
      e.type === "blood" ? 0x651c13 : 0x241f1d,
      e.x,
      e.y,
      e.z,
      0.05,
      0.05,
      0.05,
    );
    if (e.type === "blood") {
      mark.position.y = floorY(e.x, e.z, this.map) + 0.058;
      mark.scale.set(0.31, 0.003, 0.15);
      mark.rotation.y = Math.random() * 6;
    }
    this.marks.push(mark);
    if (this.marks.length > 54) this.marks.shift().removeFromParent();

    const blood = e.type === "blood";
    if (blood) {
      if (id === e.id) this.hit = 0.3;
      else if (id === e.victim) {
        this.hurt = 0.75;
        this.attacker = e.id;
      }
    }
    for (let i = 0; i < (this.quality ? 18 : 7); i++) {
      const size = Math.random() * 0.064 + 0.018;
      const o = part(
        this.scene,
        blood ? 0x901204 : e.type === "shatter" ? 0xabe6ee : 0xc2b9a0,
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
  draw(g, id, input, delta, showReplay = true) {
    this.renderer.info.reset();
    const p = g.players[id],
      q = g.players[this.attacker] ?? g.players[id ? 0 : 1],
      w = innerWidth,
      h = innerHeight;
    this.cameraFeed.aspect = w / h;
    this.cameraFeed.updateProjectionMatrix();
    this.renderer.domElement.dataset.optic =
      String(magnifications[this.zoomIndex]) + "x " + reticles[this.reticle];
    if (this.lastRound !== g.round) {
      this.lastRound = g.round;
      this.resetEffects();
      this.inertia = 0;
      this.lastYaw = input.yaw;
    }
    if (
      this.pacing.frame(this.realDelta ?? delta, this.renderer.domElement.width)
    ) {
      this.limit = this.pacing.cap;
      this.resize();
    }
    if (this.auto) {
      // Change shadow and effect cost only after resolution has had time to react.
      this.pressure =
        this.pacing.mean > 23 && this.limit <= 1170 ? this.pressure + 1 : 0;
      this.spareFrames =
        this.pacing.mean < 17.9 && this.limit > 1280 ? this.spareFrames + 1 : 0;
      if (this.pressure >= 65 || this.spareFrames >= 440) {
        this.quality = this.pressure ? 0 : 1;
        this.renderer.shadowMap.enabled = this.quality > 0;
        this.pressure = this.spareFrames = 0;
      }
    }
    if (
      this.shellDelay > 0 &&
      (this.shellDelay -= delta) <= 0 &&
      p.weapon === sniper
    )
      this.eject();
    const live = g.phase === "live",
      heist = g.mode === "heist",
      me = g.robber === id;
    const t = g.time,
      rate = 1 - Math.exp(-delta * 18);
    this.tape.capture(g);
    this.shooter.visible = false;
    const replay = showReplay ? playback(g) : null;
    const wpn = weapons[p.weapon],
      long = p.weapon === sniper;
    const cycling =
      this.cycle && long && p.cool > 0.31 && p.cool < 1.36 && !p.steady;
    const scoped =
      !cycling &&
      input.scope &&
      !p.draw &&
      !p.reload &&
      (live || (g.phase === "result" && g.timer > 3.3)) &&
      p.hp > 0;
    this.zoom = mix(this.zoom, scoped ? 1 : 0, rate);
    const z = this.zoom,
      cam = this.cam;
    const a = aim({ ...p, yaw: input.yaw, pitch: input.pitch }, t);
    this.ray = a;
    this.inertia = mix(
      this.inertia,
      clamp(
        Math.sin(input.yaw - (this.lastYaw ?? input.yaw)) * 0.7,
        -0.052,
        0.052,
      ),
      1 - Math.exp(-delta * 14),
    );
    this.lastYaw = input.yaw;
    cam.fov = mix(
      this.fov + (p.speed > 4 ? 3 : 0),
      long ? magnifiedFov(this.fov, magnifications[this.zoomIndex]) : wpn.fov,
      z,
    );
    cam.updateProjectionMatrix();
    const bob = Math.min(1, p.speed / 3) * (1 - z) * (this.reduced ? 0.2 : 1);
    cam.position.set(p.x, eye(p), p.z);
    cam.rotation.set(
      a.pitch - (p.hp ? 0 : 0.18),
      -a.yaw,
      p.hp ? 0 : 0.26,
      "YXZ",
    );
    cam.updateMatrixWorld();
    const others = g.players.filter((o) => o.id !== id);
    for (const a of this.actors) a.visible = false;
    this.actor.visible = true;
    if (replay) {
      if (replay.intro) {
        const frames = this.tape.sample(g, replay.elapsed / 0.59);
        if (frames) {
          replay.target = frames[g.replay.victim];
          replay.shooter = frames[g.replay.id];
          this.shooter.visible = true;
          pose(
            this.shooter,
            replay.shooter,
            g.time,
            heist && g.loot && g.robber === g.replay.id,
          );
        }
      }
      this.director.stage(this.scene, cam, g, replay);
      pose(
        this.actor,
        replay.target,
        replay.intro ? g.time : replay.elapsed,
        heist && g.loot && replay.target.id === g.robber,
        replay.fall,
      );
    } else {
      this.director.clear();
      others.forEach((other, j) => {
        if (!this.actors[j]) {
          const actor = soldier();
          this.actors.push(actor);
          this.scene.add(actor);
        }
        const actor = this.actors[j];
        actor.visible = true;
        pose(
          actor,
          other,
          t,
          heist && !me && g.loot,
          other.hp ? 0 : clamp((t - other.down) * 2.5, 0, 1),
        );
      });
    }
    if (g.map === 3 && !heist)
      for (const a of [...this.actors, this.shooter]) {
        const dynamic = this.quality === 3;
        if (a.userData.dynamic !== dynamic) {
          a.userData.dynamic = dynamic;
          a.traverse((o) => {
            if (o.isSkinnedMesh) o.castShadow = dynamic;
          });
        }
      }
    this.scene.userData.animate?.(g, this.quality ?? 1, id);
    const snow = this.scene.userData.snow;
    if (snow) snow.position.y = -((t * 1.24) % 19);
    this.flying = this.flying.filter((o) => {
      const a = o.userData;
      a.v.y -= delta * 9.81;
      o.position.addScaledVector(a.v, delta);
      o.rotation.x += delta * (a.shell ? 29 : 4);
      const ground = floorY(o.position.x, o.position.z, g.map);
      if (a.shell && o.position.y < ground + 0.065 && a.v.y < 0) {
        a.v.y *= -0.37;
        o.position.y = ground + 0.065;
      }
      if ((a.life -= delta) > 0 && o.position.y > ground) return true;
      o.removeFromParent();
      return false;
    });
    this.haze.frame(delta);
    this.renderer.clear();
    const screen =
      live &&
      heist &&
      g.power &&
      input.camera &&
      distance(p, { x: 13, z: 0 }) < 2.6;
    const pip =
      this.quality >= 2 &&
      long &&
      z > 0.68 &&
      !replay &&
      p.hp &&
      !screen &&
      this.pacing.cap > 940;
    if (pip) this.lens.draw(this.renderer, this.scene, cam, this.fov);
    else this.renderer.render(this.scene, screen ? this.cameraFeed : cam);
    if (screen) {
      const c = this.ctx;
      c.clearRect(0, 0, w, h);
      c.fillStyle = "#61bcb51c";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#060c1255";
      for (let j = 0; j < h; j += 4) c.fillRect(0, j, w, 1);
      c.fillStyle = "#e1ffec";
      c.font = "bold 16px monospace";
      c.textAlign = "center";
      c.fillText(
        "●  CAM 01     /     ATRIUM     /     RELEASE Q TO RETURN",
        w / 2,
        55,
      );
      return;
    }
    if (!replay && (!long || z <= 0.68) && p.hp) {
      const gun = this.guns[p.weapon];
      const indoor =
        heist ||
        (g.map === 3 &&
          Math.max(Math.abs(p.x), Math.abs(p.z)) >= 59 &&
          Math.max(Math.abs(p.x), Math.abs(p.z)) < 76 &&
          Math.min(Math.abs(p.x), Math.abs(p.z)) > 8);
      this.key.position.set(
        Math.cos(p.yaw + 0.48) * 2,
        1.55,
        -Math.sin(p.yaw + 0.48) * 2,
      );
      this.key.intensity = mix(
        this.key.intensity,
        indoor ? 1.15 : g.map === 2 ? 0.64 : 2.65,
        rate,
      );
      this.key.color.setHex(
        heist
          ? 0xffcc91
          : g.map === 2
            ? 0x9acaff
            : g.map === 3
              ? 0xffce96
              : 0xffefd1,
      );
      this.overlay.environmentIntensity = indoor
        ? 0.33
        : g.map === 2
          ? 0.23
          : 0.57;
      const lift = cycling ? Math.sin(((1.36 - p.cool) / 1.05) * Math.PI) : 0;
      const breath = Math.sin(t * 1.91) * 0.0035 * (1 - z);

      this.guns.forEach((m) => (m.visible = m === gun));
      const tilt = Math.sin(
        (Math.PI * p.reload) / (p.reloadLength || wpn.reload),
      );
      const proximity = cover(
        g.mode,
        cam.position,
        { x: Math.sin(input.yaw) * 1.1, y: 0, z: -Math.cos(input.yaw) * 1.1 },
        0,
        g,
      );
      const lower =
        Math.max(
          p.speed > 4 ? 0.74 : 0,
          Math.max(0, 1 - proximity),
          p.using ? 0.65 : 0,
        ) *
        (1 - z);
      const inspect =
        input.inspect && !p.scope && !p.reload && !p.draw && !p.using;
      this.inspect = mix(this.inspect || 0, inspect ? 1 : 0, rate);
      const show = this.inspect;
      const clip = handling(p);
      const hide = T.MathUtils.smoothstep(p.draw / wpn.draw, 0, 1);
      const motion = this.reduced ? 0.25 : 1;
      const raise = [0.154, 0.078, 0.16, 0.147][p.weapon],
        side = p.weapon === 1 ? 0.152 : 0.228;
      const rise = p.weapon === 1 ? 0.226 : 0.29;
      const depth = p.weapon === 1 ? 0.372 : 0.41;
      const sway = Math.sin(p.walk) * 0.011 * bob * (this.reduced ? 0.2 : 1);

      gun.position.set(
        side * (1 - z) +
          sway -
          this.inertia * (1 - z) * motion +
          show * 0.04 +
          clip.lateral +
          clip.settle * 0.048,
        -mix(rise, raise, z) +
          Math.cos(p.walk * 2) * bob * 0.009 +
          tilt * 0.086 +
          breath +
          lift * 0.048 -
          lower * 0.09 +
          show * 0.17 -
          hide * 0.39,
        -depth +
          p.kick * 1.6 -
          show * 0.24 -
          clip.push -
          lift * 0.105 +
          clip.echo,
      );
      gun.rotation.set(
        0.044 * (1 - z) +
          p.kick * 1.15 +
          clip.tilt +
          motion * (clip.echo * 0.79 - clip.settle * 0.081) -
          0.26 * hide -
          lower * 0.59 +
          show * 0.11,
        0.125 * (1 - z) -
          lift * 0.067 -
          tilt * 0.34 +
          show * (1.25 + 0.21 * Math.sin(t * 2)),
        -0.057 * (1 - z) -
          clip.cant +
          lift * 0.32 -
          0.29 * hide -
          p.lean * 0.048 +
          show * 0.35 -
          lower * 0.4,
      );
      if (!gun.userData.field && gun.userData.bolt)
        gun.userData.bolt.position.z =
          Math.max(0, 1 - Math.abs(p.cool - 0.83) * 3) * 0.11;
      if (!gun.userData.field && gun.userData.slide)
        gun.userData.slide.position.z = Math.min(1, p.kick * 26) * 0.041;
      handleWeapon(gun, p, tilt);
      this.renderer.clearDepth();
      this.renderer.render(this.overlay, this.gunCam);
    }
    const ctx = this.ctx;
    ctx.clearRect(0, 0, w, h);
    const rect = (x, y, width, height, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, width, height);
    };
    const fontScale = this.large ? 1.14 : 1;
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
      ctx.font = "bold " + size * fontScale + "px " + font;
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
    if (this.metrics)
      text(
        Math.round(1000 / this.pacing.mean) +
          " FPS   /   " +
          this.renderer.domElement.width +
          " PX" +
          (this.auto
            ? this.quality
              ? "  AUTO"
              : "  AUTO ECO"
            : pip
              ? "   /   DUAL"
              : ""),
        119,
        h - 90,
        12,
        cream,
      );
    if (replay) {
      this.director.caption(ctx, w, h, g, replay, id);
      return;
    }
    for (const q of others) {
      const teammate = team(g, q.id) === team(g, id);
      const front =
        -Math.cos(q.yaw) * (p.z - q.z) + Math.sin(q.yaw) * (p.x - q.x);
      if (!q.hp) continue;
      if (teammate) {
        const mark = spot(q.x, eye(q) + 0.38, q.z);
        if (mark.ok) text("◆ " + g.names[q.id], mark.x, mark.y, 12, ice);
        continue;
      }
      if (
        q.weapon !== sniper ||
        q.scope <= 0.65 ||
        front <= distance(p, q) * 0.84
      )
        continue;
      const v = spot(q.x, eye(q), q.z);
      if (
        v.ok &&
        cover(
          g.mode,
          cam.position,
          {
            x: q.x - p.x,
            y: eye(q) - eye(p),
            z: q.z - p.z,
          },
          0,
          g,
        ) === Infinity
      ) {
        const r = (6.5 - z * 3.9) * (1 + 0.22 * Math.sin(t * 10));
        const light = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, r);
        light.addColorStop(0, "#fff");
        light.addColorStop(0.17, "#ffdc85dd");
        light.addColorStop(1, "#ff872300");
        rect(v.x - r, v.y - r, 2 * r, 2 * r, light);
        line(v.x - r, v.y, v.x + r, v.y, "#fff6");
      }
    }
    if (this.hurt > 0) {
      const bearing =
        Math.atan2(q.x - p.x, p.z - q.z) - input.yaw - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, h * 0.22, bearing - 0.33, bearing + 0.33);
      ctx.strokeStyle = "rgba(255,64,32," + this.hurt + ")";
      ctx.lineWidth = 6;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(cx, cy);
    if (long && z > 0.68) {
      const r = Math.min(cx, cy) * 0.914;
      ctx.beginPath();
      ctx.rect(-cx, -cy, w, h);
      ctx.arc(0, 0, r, 0, Math.PI * 2, true);
      ctx.fillStyle = pip ? "#03070bb5" : "#020406";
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
      const lensGradient = ctx.createRadialGradient(0, 0, r * 0.62, 0, 0, r);
      lensGradient.addColorStop(0, "#99caff00");
      lensGradient.addColorStop(0.82, "#1a2a3944");
      lensGradient.addColorStop(0.95, "#749aa440");
      lensGradient.addColorStop(1, "#02080cee");
      ctx.fillStyle = lensGradient;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
      ctx.strokeStyle = "#5d6a6d";
      ctx.lineWidth = 1;
      ctx.stroke();
      rim(ctx, r);
      const step = (h / (2 * Math.tan((cam.fov * Math.PI) / 360))) * 0.001;
      const ink = "#0b1113";
      if (this.reticle === 2) {
        line(-7, 7, 0, 0, "#e53519", 2.2);
        line(7, 7, 0, 0, "#e53519", 2.2);
        line(0, 11, 0, r, ink, 1);
        for (const side of [-1, 1]) line(19 * side, 0, r * side, 0, ink, 2);
      } else
        for (let j = 0; j < 4; j++) {
          line(0, 2, 0, r, ink, 1);
          if (j !== 2) line(0, r * 0.6, 0, r, ink, 4);
          for (
            let i = 1;
            i <= (this.reticle === 0 ? 20 : 0) && i * step < r;
            i++
          ) {
            let s = i % 5 ? 2 : 5;
            line(-s, i * step, s, i * step, ink, 1);
          }
          ctx.rotate(Math.PI / 2);
        }
      rect(-1.2, -1.2, 2.4, 2.4, "#fd310d");
      text(
        p.scope >= wpn.ads
          ? magnifications[this.zoomIndex] +
              "×   /   " +
              reticles[this.reticle].toUpperCase()
          : "SETTLING",
        0,
        r * 0.76,
        12,
        cream,
      );
    } else if (!long && z > 0.67) {
      ctx.beginPath();
      ctx.arc(0, 0, 2.15, 0, Math.PI * 2);
      ctx.fillStyle = "#ff4525";
      ctx.shadowBlur = 6;
      ctx.shadowColor = "red";
      ctx.fill();
    } else if (live && !this.minimal && (heist || g.rule !== 2)) {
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
    if (this.flash > 0 && !long && z < 0.68) {
      const x = cx + w * 0.038,
        y = cy + h * 0.15,
        r = h * this.flash * 1.67;
      const bloom = ctx.createRadialGradient(x, y, 0, x, y, r);
      bloom.addColorStop(0, "#fffbd6");
      bloom.addColorStop(0.31, "#ffb4499c");
      bloom.addColorStop(1, "#ff790000");
      rect(x - r, y - r, r * 2, r * 2, bloom);
    }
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
    text(rivalScore(g, id), cx + 88, 50, 23, hot);
    text(
      live
        ? g.range
          ? "RANGE"
          : g.rule === 1
            ? "KILLS"
            : clock
        : "ROUND " + g.round,
      cx,
      48,
      18,
    );
    text(g.range ? "TARGETS HIT" : "FIRST TO " + g.goal, cx, 82, 11);
    if (g.range) {
      text(this.tuning, cx, 108, 12, ice);
      text(
        "− / +   LOOK       [ / ]   SCOPE       \\   DEVICE       ESC   EXIT",
        cx,
        h - 72,
        12,
        cream,
      );
    }
    if (g.players.length > 2) {
      g.players.forEach((o, j) => {
        const y = 32 + 22 * j,
          friend = team(g, j) === team(g, id);
        rect(w - 207, y - 15, 181, 21, "#061018b0");
        text(
          (j === id ? "YOU" : g.names[j]) + (o.hp ? "" : "  ×"),
          w - 197,
          y,
          11,
          o.hp ? (friend ? ice : cream) : "#888",
          "left",
        );
        text(g.scores[j], w - 36, y, 12, friend ? ice : hot, "right");
      });
    }
    if (live && g.frag && g.time - g.frag.at < 2.35) {
      const f = g.frag;
      text(
        g.names[f.by] +
          "   ›   " +
          g.names[f.victim] +
          "   /   " +
          f.meters +
          " m",
        cx,
        119,
        13,
        hot,
      );
    }
    if (live && !p.hp)
      text(
        g.rule === 1
          ? "RESPAWN  /  " + Math.ceil(2.5 - t + p.down)
          : "OUT   /   WAITING FOR NEXT ROUND",
        cx,
        cy + 74,
        16,
        cream,
      );
    if (p.shield > 0) text("SPAWN PROTECTION", cx, cy + 78, 12, ice);

    const role = g.range
      ? "PRACTICE RANGE"
      : heist
        ? me
          ? "ROBBER"
          : "HUNTER"
        : formats[g.format].toUpperCase() +
          "   /   " +
          mapsList[g.map].toUpperCase();
    const goal = g.range
      ? g.stats[0].hits + " hits / " + g.stats[0].shots + " shots"
      : heist
        ? me
          ? g.loot
            ? "Get to the exit"
            : "Crack the vault"
          : g.loot
            ? "Stop the escape"
            : "Defend the vault"
        : g.rule === 1
          ? "Race to 15 eliminations"
          : g.format === 1
            ? "Eliminate the opposing team"
            : g.format === 2
              ? "Be the last sniper standing"
              : "Eliminate the other sniper";
    text(role, 32, 43, 14, hot, "left");
    text(goal, 32, 65, 15, cream, "left", "Arial");
    if (this.ping != null)
      text(
        this.rival + "   /   " + (this.ping ? this.ping + " ms" : "…"),
        32,
        86,
        12,
        this.ping > 160 ? hot : ice,
        "left",
      );
    if (heist && live) {
      const obj = g.loot ? g.escape : vault,
        v = spot(obj.x, floorY(obj.x, obj.z) + 1.45, obj.z),
        dist = distance(obj, p);
      if (!scoped && dist > 2.65) {
        const l = clamp(v.x, 70, w - 70),
          u = clamp(v.y, 110, h - 115);
        const rel = Math.atan2(obj.x - p.x, p.z - obj.z) - input.yaw;
        const x = v.ok ? l : Math.sin(rel) > 0 ? w - 73 : 73,
          y = v.ok
            ? Math.abs(l - cx) < 90 && Math.abs(u - cy) < 65
              ? cy - 74
              : u
            : cy;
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
    if (live && heist) {
      const gate = doors.findIndex(
        (d) => Math.abs(d.x - p.x) < 2.45 && Math.abs(d.z - p.z) < 2.1,
      );
      if (gate >= 0)
        text(
          "E   /   " + (g.open[gate] ? "CLOSE" : "OPEN") + " SHUTTER",
          cx,
          cy + 102,
          14,
        );
      if (distance(p, { x: 13, z: 0 }) < 2.55)
        text(
          "E   /   " +
            (g.power ? "BLACKOUT      HOLD Q   /   CAMERA" : "RESTORE POWER"),
          cx,
          cy + 102,
          14,
        );
    }
    if (this.minimal && live) return;
    if (heist) {
      const width = Math.min(114, (w - 64) / 4);
      for (const [j, def] of weapons.entries()) {
        const x = w - 32 - width * (4 - j),
          sel = j === p.weapon;
        rect(
          x,
          w < 1120 ? 91 : 26,
          width - 4,
          35,
          sel ? "#101a1fef" : "#0d1319aa",
        );
        rect(
          x,
          w < 1120 ? 126 : 61,
          width - 4,
          sel ? 3 : 1,
          sel ? hot : "#ffffff51",
        );
        text(
          j + 1,
          x + 10,
          w < 1120 ? 113 : 48,
          12,
          sel ? hot : "#b9c4c9",
          "left",
        );
        text(
          def.name.toUpperCase(),
          x + width * 0.56,
          w < 1120 ? 113 : 48,
          12,
          sel ? cream : "#bbc7c9",
        );
      }
    }
    text(
      wpn.name.toUpperCase() + "   /   " + wpn.tag.toUpperCase(),
      w - 32,
      h - 65,
      12,
      cream,
      "right",
    );
    const bw = Math.min(6, 148 / wpn.capacity);
    for (let k = 0; k < wpn.capacity; k++)
      rect(
        w - 32 - (wpn.capacity - k) * bw,
        h - 20,
        bw - 1,
        5,
        k < p.ammo ? (p.ammo <= wpn.capacity * 0.2 ? hot : cream) : "#ffffff40",
      );
    if (p.draw || p.reload)
      rect(
        cx - 72,
        h - 24,
        144 *
          (1 -
            (p.draw
              ? p.draw / wpn.draw
              : p.reload / (p.reloadLength || wpn.reload))),
        3,
        hot,
      );

    text(
      String(p.ammo).padStart(2, "0") +
        "  /  " +
        String(p.spare).padStart(2, "0"),
      w - 32,
      h - 30,
      24,
      p.ammo ? cream : hot,
      "right",
    );
    if (live) {
      const msg = p.draw
        ? "DRAWING"
        : p.reload
          ? "RELOADING"
          : !p.ammo
            ? p.spare
              ? "R   RELOAD"
              : heist
                ? "EMPTY   /   SWITCH WEAPON"
                : "EMPTY"
            : p.cool && long
              ? "CYCLING BOLT"
              : scoped && !p.steady
                ? "SHIFT   STEADY"
                : !scoped && g.timer > (heist ? 142 : 112)
                  ? "SPACE / RMB   AIM      F / LMB   FIRE"
                  : "";
      text(msg, cx, h - 33, 12);
    } else if (g.phase === "ready" || (g.phase === "result" && g.timer < 3.3)) {
      rect(0, cy - 72, w, 144, "#050e13ba");
      text(
        g.phase === "ready"
          ? g.loading
            ? "LOADING ARENA"
            : role + "    /    " + Math.max(1, sec)
          : g.winner === -1
            ? "DRAW"
            : team(g, g.winner) === team(g, id)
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
        g.phase === "ready"
          ? g.loading
            ? "Waiting for " + g.loading + " to load"
            : goal
          : g.reason.toUpperCase(),
        cx,
        cy + 35,
        16,
        hot,
      );
    }
    ctx.shadowBlur = 0;
  }
}
