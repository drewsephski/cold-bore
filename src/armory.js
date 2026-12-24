import * as T from "three";
import { firearm, soldier, pose } from "./models.js";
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
    const key = new T.DirectionalLight(0xffdfb2, 3.5);
    key.position.set(-1, 3, 2);
    const fill = new T.DirectionalLight(0xabe6ff, 5);
    fill.position.set(1, 1, -2);
    this.models = weapons.map((w, i) => firearm(i, false));
    this.person = soldier();
    this.scene.add(
      key,
      fill,
      new T.HemisphereLight(0xcae6ff, 0x524a49, 1.7),
      ...this.models,
      this.person,
    );
  }
  draw(now, index, operator) {
    if (now - (this.last ?? -40) < 40) return;
    this.last = now;
    const t = now / 1000,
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
    this.person.visible = operator;
    for (const [i, m] of this.models.entries())
      m.visible = i === index && !operator;
    if (operator) {
      this.camera.position.set(0, 1.27, 3.9);
      this.camera.lookAt(0, 1, 0);
      pose(
        this.person,
        {
          x: 0,
          z: 0,
          walk: 0,
          low: false,
          speed: 0,
          hp: 100,
          hitAt: -10,
          weapon: index,
          kick: 0,
          yaw: Math.PI - 0.4 + Math.sin(t * 0.54) * 0.4,
          pitch: -0.07,
          lean: 0,
        },
        t,
        false,
      );
    } else {
      const gun = this.models[index];
      const d = [0.46, 0.15, 0.66, 0.33][index],
        yaw = 1.22 + 0.48 * Math.sin(t * 0.62);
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
