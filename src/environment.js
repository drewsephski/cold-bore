import * as T from "three";
import { doors, panels, floorY, maps, solids } from "./maps.js";
import { part, cylinder } from "./models.js";

// Veined stone with a repeated procedural bump map. The low sun and
// skylight strips are reflected independently of the baked contact shadows.
function marble(scene, rng) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const c = canvas.getContext("2d");
  c.fillStyle = "#f1eadc";
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 105; i++) {
    c.strokeStyle = i % 3 ? "#60534219" : "#ffffff8a";
    c.lineWidth = rng() * 2;
    c.beginPath();
    let x = rng() * 900 - 150;
    for (let y = 0; y <= 512; y += 4) {
      x += 1.5 + (rng() - 0.5) * 10;
      c.lineTo(x + 9 * Math.sin(y * 0.037 + i), y);
    }
    c.stroke();
  }
  const map = new T.CanvasTexture(canvas);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(5, 8);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const floor = new T.Mesh(
    new T.PlaneGeometry(31.6, 51.8),
    new T.MeshStandardMaterial({
      map,
      bumpMap: map,
      bumpScale: 0.014,
      roughness: 0.29,
      metalness: 0.08,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.031, 7);
  floor.renderOrder = -3;
  floor.receiveShadow = true;
  scene.add(floor);
}
export function ambience(scene, h, box, lamp, label, rng, sun, map, wings) {
  const old = scene.userData.animate,
    steel = 0x263636,
    brass = 0xc39957;
  const details = new T.Group();
  scene.add(details);
  const hemi = scene.children.find((o) => o.isHemisphereLight);
  const blades = [],
    shutters = [],
    glass = [],
    indicators = [];
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {
    left: -31,
    right: 31,
    top: 36,
    bottom: -36,
    far: 145,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.normalBias = 0.03;
  sun.shadow.bias = -0.0003;
  scene.add(sun.target);
  const block = new T.BoxGeometry(),
    shadow = new T.ShadowMaterial();
  shadow.colorWrite = false;
  shadow.depthWrite = false;
  const shadows = new T.InstancedMesh(
    block,
    shadow,
    (h ? maps.heist.boxes : solids(map, wings)).length,
  );
  (h ? maps.heist.boxes : solids(map, wings)).forEach(
    ({ x, z, h: y, w, d }, j) =>
      shadows.setMatrixAt(
        j,
        new T.Matrix4().makeScale(w, y, d).setPosition(x, y / 2, z),
      ),
  );
  shadows.castShadow = true;
  details.add(shadows);
  if (h) {
    marble(scene, rng);
    for (let j = 0; j < 24; j++) {
      const z = -19.125 - j * 0.25;
      box(0, floorY(0, z) - 0.14, z, 32, 0.28, 0.25, 0x716a61);
      box(0, floorY(0, z), z + 0.11, 32, 0.018, 0.025, brass);
    }
    box(0, -2.55, -28, 32, 0.3, 6, 0x4d5251);
    box(0, 4.6, -27.46, 32, 0.45, 5.6, steel);
    for (const s of [-1, 1]) {
      box(15.79 * s, -1.2, -25, 0.3, 2.41, 12, steel);
      box(8 * s, 3.4, -24.85, 15.8, 2, 0.35, steel);
      lamp(8 * s, 2.39, -24.82, 15.4, 0.039, 0.19, 0xffc683);
      box(13.1 * s, 1.38, 0, 5.16, 2.84, 14, 0x415052);
      for (let j = 0; j < 28; j++)
        for (const sign of [-1, 1]) {
          const z = sign * (7.125 + j * 0.25),
            y = floorY(11, z);
          box(13.1 * s, y / 2, z, 5.18, y, 0.25, 0x525857);
          box(13.1 * s, y, z + sign * 0.108, 5.18, 0.025, 0.022, brass);
        }
      label(scene, "G A L L E R Y", s * 12.9, 4.8, -7, 6, 0.64);
      for (let z = -18; z < 32; z += 4) {
        lamp(15.54 * s, 5, z, 0.04, 4.6, 3.45, 0x97afad);
        box(s * 14.2, 8.3, z, 2.8, 0.12, 3.87, steel);
      }
    }
    for (const [j, x] of [0, -12, 12].entries()) {
      const marker = part(scene, 0x24ce9b, x, 0.06, 30, 4, 0.05, 3);
      marker.material = new T.MeshBasicMaterial({
        color: 0x66ffd1,
        transparent: true,
        opacity: 0.16,
      });
      indicators.push(marker);
      if (j) {
        box(x, 1.8, 32.4, 4, 3.6, 0.23, steel);
        label(scene, "E X I T", x, 3.92, 32.17, 4, 0.54, true, "#adffdc");
        for (const k of [-1, 1])
          box(x + k, 1.65, 32.23, 1.87, 3.25, 0.13, 0x4d6665);
      }
    }
    for (const { x, z, w, h: y, d } of doors) {
      const door = new T.Group();
      scene.add(door);
      door.position.set(x, 0, z);
      part(door, steel, 0, y / 2, 0, w, y, d);
      for (let i = 0; i < 13; i++)
        part(door, 0x596662, 0, i * 0.255 + 0.16, 0, w, 0.225, d + 0.035);
      part(door, 0xec7623, 0, 0.18, 0, w, 0.09, d + 0.058);
      shutters.push(door);
      box(x, 3.72, z, w + 0.12, 0.64, 0.43, steel);
    }
    for (const b of panels) {
      const mesh = part(scene, 0xffffff, b.x, b.y, b.z, b.w, b.h, b.d);
      mesh.material =
        b.kind === "pane"
          ? new T.MeshStandardMaterial({
              color: 0xa2eaf1,
              transparent: true,
              opacity: 0.23,
              roughness: 0.18,
              depthWrite: false,
            })
          : new T.MeshBasicMaterial({ color: 0x377587 });
      glass.push(mesh);
      if (b.kind === "pane")
        for (const sign of [-1, 1])
          box(b.x + (sign * b.w) / 2, b.y, b.z, 0.04, b.h, 0.05, brass);
    }
    label(scene, "S E C U R I T Y", 13, 5.45, 3.2, 5, 0.62);
    for (const s of [-1, 1]) {
      box(13 + s * 0.5, 4.43, 0, 0.9, 0.55, 0.16, steel);
      lamp(13 + s * 0.5, 4.43, 0.09, 0.81, 0.43, 0.02, 0x44c9aa);
    }
    const dust = new T.BufferGeometry(),
      p = [];
    for (let j = 0; j < 1150; j++)
      p.push((rng() - 0.5) * 27, rng() * 10, (rng() - 0.5) * 53);
    dust.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    const motes = new T.Points(
      dust,
      new T.PointsMaterial({
        size: 0.017,
        color: 0xffedc2,
        opacity: 0.53,
        transparent: true,
        depthWrite: false,
      }),
    );
    details.add(motes);
    details.userData.motes = motes;
  } else {
    for (const s of [-1, 1])
      for (const [x, z, y] of [
        [6, 69, 1.96],
        [-19, 82, 2],
      ]) {
        const rotor = new T.Group();
        rotor.position.set(x * s, y + 0.16, z * s);
        details.add(rotor);
        blades.push(rotor);
        cylinder(rotor, steel, 0, 0.06, 0, 0.17, 0.15, false);
        for (let j = 0; j < 4; j++)
          part(rotor, steel, 0, 0, 0, 0.21, 0.045, 1.76).rotation.y =
            (j * Math.PI) / 4;
        for (const dx of [-0.9, 0.9])
          box(x * s + dx, y + 0.12, z * s, 0.04, 0.15, 1.93, steel);
      }
  }
  scene.userData.animate = (g, quality, id) => {
    old?.(g);
    details.visible = quality > 0;
    if (h) {
      shutters.forEach((m, j) => (m.position.y = g.open[j] ? 3.35 : 0));
      glass.forEach((m, j) => (m.visible = !g.broken.includes(j)));
      indicators.forEach(
        (m) => (m.visible = g.loot && m.position.x === g.escape.x),
      );
      details.userData.motes.position.set(
        Math.cos(g.time * 0.34),
        Math.sin(g.time * 0.6) * 0.55,
        0,
      );
      const alarm = g.loot ? Math.min(1, 0.4 + (g.time - g.alarmAt) / 16) : 0;
      hemi.intensity = g.power ? 1.72 - alarm * 0.6 : 0.45;
      sun.intensity = g.power ? 1.88 - alarm * 0.65 : 0.33;
      hemi.color
        .set(g.power ? 0xfff4e2 : 0x9fc3ee)
        .lerp(
          new T.Color(0xff5a39),
          alarm * (0.45 + 0.3 * Math.sin(g.time * 6)),
        );
    } else {
      const pos = g.players[id];
      if (scene.userData.rain)
        scene.userData.rain.position.set(pos.x, -((g.time * 17) % 10), pos.z);
      sun.target.position.set(pos.x, 0, pos.z);
      sun.position.set(pos.x + 54, 52, pos.z - 28);
      scene.userData.sky.material.uniforms.clock.value = g.time;
      blades.forEach((b) => (b.rotation.y = g.time * 3.5));
      scene.userData.snow.position.x = Math.sin(g.time * 0.31) * 6;
    }
  };
}
