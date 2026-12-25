import * as T from "three";
import { firearm, soldier, pose } from "./models.js";
import { probe } from "./optics.js";
import { weapons } from "./arsenal.js";

// A separate transparent layer lets the loadout preview keep the cover art.
export class Armory {
  constructor(canvas) {
    this.renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    this.camera = new T.PerspectiveCamera(31, 1, 0.01, 20);
    this.scene = new T.Scene();
    const key = new T.DirectionalLight(0xffdfc6, 2.43);
    key.position.set(-1, 3, 2);
    const fill = new T.DirectionalLight(0xabe6ff, 4.7);
    fill.position.set(1, 1, -2);
    this.models = weapons.map((w, i) => firearm(i, false));
    this.team = [soldier()];
    this.yaw = 0;
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      this.grab = e.clientX;
    };
    canvas.onpointermove = (e) => {
      if (canvas.hasPointerCapture(e.pointerId)) {
        this.yaw += (e.clientX - this.grab) * 0.009;
        this.grab = e.clientX;
      }
    };
    canvas.ondblclick = () => (this.yaw = 0);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    this.scene.environment = probe();
    this.scene.environmentIntensity = 0.46;
    this.scene.add(
      key,
      fill,
      new T.HemisphereLight(0xcae6ff, 0x524a49, 0.91),
      ...this.models,
      this.team[0],
    );
  }
  draw(now, index, operator, count = 1, reduced = false) {
    if (this.operator !== operator || index !== this.index) {
      this.yaw = 0;
      this.index = index;
      this.operator = operator;
    }
    while (this.team.length < count) {
      const m = soldier();
      this.team.push(m);
      this.scene.add(m);
    }
    if (document.hidden || now - (this.last ?? -40) < (count > 1 ? 64 : 40))
      return;
    if (
      reduced &&
      this.frozen ===
        [this.yaw, index, count, operator, innerWidth, innerHeight].join(",")
    )
      return;
    this.frozen = reduced
      ? [this.yaw, index, count, operator, innerWidth, innerHeight].join(",")
      : null;
    this.last = now;
    const t = reduced ? 0 : now / 1000,
      canvas = this.renderer.domElement;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!h || !w) return;
    if (w !== this.w || h !== this.h) {
      this.w = w;
      this.h = h;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }
    this.team.forEach((m, i) => (m.visible = operator && i < count));
    for (const [i, m] of this.models.entries())
      m.visible = i === index && !operator;
    if (operator) {
      const spread = (count - 1) * 0.76,
        solo = count === 1;
      this.camera.position.set(
        0,
        solo ? 1.36 : 1.17,
        solo
          ? 2.74
          : Math.max(4.1, ((spread + 1.17) * 1.95) / this.camera.aspect),
      );
      this.camera.lookAt(0, solo ? 1.219 : 0.99, 0);
      for (let i = 0; i < count; i++) {
        const offset = i - (count - 1) / 2;
        const person = this.team[i];
        pose(
          person,
          {
            id: i,
            map: 3,
            x: offset * 0.76,
            z: -Math.abs(offset) * 0.21,
            walk: 0,
            low: false,
            speed: 0,
            hp: 100,
            hitAt: -10,
            weapon: index,
            kick: 0,
            yaw:
              Math.PI +
              0.53 +
              offset * 0.32 +
              Math.sin(t * 0.44 + i) * 0.075 -
              this.yaw,
            pitch: -0.194 + 0.012 * Math.cos(t * 2 + i),
            lean: 0,
          },
          t + i,
          false,
        );
        person.position.y = 0;
        person.userData.shadow.visible = false;
      }
    } else {
      const gun = this.models[index];
      const d = [0.46, 0.15, 0.66, 0.33][index],
        yaw = this.yaw + 1.36 + 0.31 * Math.sin(t * 0.62);
      gun.rotation.set(0.08, yaw, -0.12, "YXZ");
      gun.position.copy(new T.Vector3(0, 0, d).applyQuaternion(gun.quaternion));
      this.camera.position.set(
        0,
        0.12,
        [1.75, 0.78, 2.67, 1.62][index] /
          Math.min(1, this.camera.aspect * 0.67),
      );
      this.camera.lookAt(0, 0, 0);
    }
    this.renderer.render(this.scene, this.camera);
  }
}
