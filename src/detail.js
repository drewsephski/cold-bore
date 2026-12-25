import * as T from "three";
import { maps } from "./maps.js";
import { part, cylinder } from "./models.js";
// Bake contact shadows, oblique skylight and surface wear into one floor layer
// per play area. The lighting pass costs one draw call even on integrated GPUs.
function floor(scene, bank, z0, rand) {
  const w = bank ? 32 : 51.6,
    d = bank ? 63 : 26;
  const page = document.createElement("canvas");
  page.width = bank ? 768 : 1536;
  page.height = bank ? 1536 : 768;
  const c = page.getContext("2d");
  c.scale(page.width / w, page.height / d);
  c.translate(w / 2, d / 2 - z0);
  c.fillStyle = bank ? "#100d16a6" : "#1a33451a";
  c.fillRect(-w / 2, z0 - d / 2, w, d);
  if (bank) {
    c.save();
    c.transform(1, -0.19, 0.12, 1, -1.7, 0);
    c.shadowBlur = 24;
    c.shadowColor = "#ffe3aa9c";
    for (let j = -10; j <= 10; j++)
      for (let i = -3; i <= 3; i++) {
        c.fillStyle = "rgba(255,228,180," + (0.24 + rand() * 0.085) + ")";
        c.fillRect(i * 2, j * 4, 1.84, 3.68);
      }
    c.restore();
    for (const side of [-1, 1])
      for (let k = -26; k < 30; k += 4) {
        const x = side * 7.1,
          g = c.createRadialGradient(x, k, 0, x, k, 3);
        g.addColorStop(0, "#ffc4654a");
        g.addColorStop(1, "#ffbf6000");
        c.fillStyle = g;
        c.fillRect(x - 3, k - 3, 6, 6);
      }
  } else {
    for (let i = 0; i < 3100; i++) {
      c.fillStyle = rand() > 0.6 ? "#f2fdff37" : "#22333f11";
      c.fillRect(
        rand() * w - w / 2,
        z0 + (rand() - 0.5) * d,
        rand() * 0.52,
        0.012 + rand() * 0.03,
      );
    }
    for (const x of [-23, -9, 9, 23]) {
      for (let i = 0; i < 26; i++) {
        c.fillStyle = "#233f4d20";
        c.fillRect(
          x + (i % 2) * 0.24 + rand() * 0.08,
          z0 - 10 + i * 0.77,
          0.16,
          0.315,
        );
      }
    }
  }
  for (const b of maps[bank ? "heist" : "duel"].boxes) {
    if (Math.abs(b.z - z0) > d / 2 + 1) continue;
    const dx = -b.h * (bank ? 0.29 : 1.16),
      dz = b.h * (bank ? 0.15 : 0.63);
    const l = b.x - b.w / 2,
      r = l + b.w,
      t = b.z - b.d / 2,
      f = t + b.d;
    c.shadowBlur = bank ? 9 : 4;
    c.shadowColor = "#12182698";
    c.beginPath();
    c.moveTo(l, t);
    c.lineTo(r, t);
    c.lineTo(r, f);
    c.lineTo(r + dx, f + dz);
    c.lineTo(l + dx, f + dz);
    c.lineTo(l + dx, t + dz);
    c.closePath();
    c.fillStyle = bank ? "#16131661" : "#23354976";
    c.fill();
    c.shadowBlur = 18;
    c.fillStyle = "#0f1a2299";
    c.fillRect(l, t, b.w, b.d);
  }
  c.shadowBlur = 0;
  if (bank) {
    for (let i = 0; i < 144; i++) {
      const x = (rand() - 0.5) * 25,
        z = rand() * 55 - 26;
      c.save();
      c.translate(x, z);
      c.rotate(rand() * 3);
      c.fillStyle = rand() < 0.37 ? "#a2ae8fdd" : "#ede6d8db";
      c.fillRect(0, 0, 0.145, 0.215);
      c.fillStyle = "#493e343f";
      c.fillRect(0.02, 0.034, 0.1, 0.04);
      c.restore();
    }
  }
  const tex = new T.CanvasTexture(page);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  const plane = new T.Mesh(
    new T.PlaneGeometry(w, d),
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  plane.rotation.x = -Math.PI / 2;
  plane.position.set(0, bank ? 0.037 : 0.016, z0);
  if (bank) {
    plane.material.map.repeat.y = 0.8;
    plane.material.map.offset.y = 0.15;
    plane.scale.y = 0.8;
    plane.position.z = 6.3;
  }
  plane.renderOrder = -2;
  scene.add(plane);
}
export function detail(scene, h, box, lamp, label, rand, map) {
  const bronze = 0xb8945e,
    graphite = 0x253339;
  if (!h) {
    for (const side of [-1, 1]) {
      floor(scene, false, side * 77.5, rand);
      // Distant construction silhouettes, rotor stacks and cable runs.
      const x = -side * 49,
        z = -side * 115;
      if (map !== 1) {
        for (const off of [-0.86, 0.86]) {
          box(x + off, 5, z, 0.26, 68, 0.3, 0x81503b);
          box(x + 6, 32 + off, z, 46, 0.24, 0.32, 0x8e5440);
        }
        for (let i = 0; i < 24; i++) {
          box(x - 17 + i * 2, 32, z, 0.16, 1.8, 0.25, 0x745145);
          box(x, -28 + i * 2.55, z, 1.8, 0.18, 0.26, 0x745145);
        }
        box(x - 15, 31, z, 4, 3.4, 2.2, graphite);
        box(x + 3, 32, z, 2.6, 2.4, 2.4, 0x925a32);
        box(x + 23, 24, z, 0.087, 16, 0.08, graphite);
        box(x + 23, 16, z, 0.54, 0.74, 0.51, 0xc27939);
        lamp(x, 39.2, z, 0.37, 0.37, 0.37, 0xff6a36);
      }
      for (let j = 0; j < 2; j++) {
        const edge = side * (24.5 + j * 0.32);
        box(edge, 0.15, side * 78, 0.2, 0.21, 21, 0x6d7774);
        for (let k = 0; k < 6; k++)
          box(edge, 0.15, side * (68 + k * 3.8), 0.26, 0.24, 0.14, graphite);
      }
      for (let j = 0; j < 17; j++) {
        box(
          side * (j * 3 - 24),
          0.46,
          side * 64.33,
          0.021,
          0.75,
          0.05,
          0x46555c,
        );
        box(
          side * (j * 3 - 24),
          0.71,
          side * 64.36,
          0.33,
          0.066,
          0.055,
          0xd07428,
        );
      }
      for (const b of maps.duel.boxes.filter(
        (b) => Math.sign(b.z) === side && b.kind === "shed",
      )) {
        box(b.x, b.h + 0.24, b.z, 2.7, 0.43, 1.8, graphite);
        box(b.x, b.h + 0.48, b.z, 2.77, 0.06, 1.85, 0xd4e0e1);
        for (let j = 0; j < 6; j++)
          box(
            b.x - 1.1 + j * 0.45,
            b.h + 0.26,
            b.z,
            0.064,
            0.27,
            1.87,
            0x888e90,
          );
      }
    }
    return;
  }
  floor(scene, true, 1, rand);
  const lampHeads = [];
  for (const s of [-1, 1]) {
    for (let z = -24; z <= 24; z += 8) {
      const x = 8 * s;
      for (let j = 0; j < 7; j++)
        box(x - 0.68 + 0.225 * j, 4.88, z, 0.045, 7.19, 1.62, 0x978c77);
      for (const y of [1.11, 7.34, 7.61])
        box(x, y, z, 1.68, 0.063, 1.68, bronze);
      if (z % 16 === 0) {
        const bx = 5.96 * s;
        box(bx, 6.51, z, 2, 3.74, 0.07, 0x0e3738);
        for (const offset of [-0.94, 0.94])
          box(bx + offset, 6.51, z, 0.04, 3.74, 0.08, bronze);
        for (const offset of [-1.76, 1.76])
          box(bx, 6.51 + offset, z, 2, 0.04, 0.08, bronze);
        for (const sign of [-1, 1])
          label(
            scene,
            "M",
            bx,
            6.81,
            z + sign * 0.06,
            8.8,
            1.6,
            sign < 0,
            "#ebca92",
          );
        for (let j = -1; j <= 1; j++)
          box(
            bx,
            5.72 + j * 0.083,
            z,
            0.77 - 0.1 * Math.abs(j),
            0.019,
            0.088,
            bronze,
          );
      }
    }
    for (let z = -28; z <= 28; z += 4) {
      for (let j = -2; j <= 2; j++)
        box(15.49 * s, 4.8, z + j * 0.64, 0.11, 5.64, 0.033, bronze);
      for (const y of [2.28, 4.83, 6.98])
        box(15.45 * s, y, z, 0.09, 0.06, 3.6, bronze);
      for (const y of [6.04, 7.74])
        box(7.1 * s, y, z, 0.46, 0.11, 0.46, bronze);
    }
    for (const [n, z] of [-13, 6, 17].entries()) {
      const x = 4.8 * s;
      for (let j = -2; j <= 2; j++) {
        box(x + j, 0.595, z, 0.041, 0.78, 1.435, bronze);
        box(x + j, 0.62, z, 0.84, 0.62, 1.418, 0x49312a);
      }
      for (const dx of [-1.72, 1.72]) {
        box(x + dx, 1.222, z, 0.62, 0.036, 0.36, graphite);
        box(x + dx, 1.302, z, 0.21, 0.14, 0.14, graphite);
      }
      for (let j = 0; j < 3; j++) {
        box(x, 1.221 + j * 0.049, z, 0.33, 0.047, 0.157, 0x94a478);
        box(x, 1.224 + j * 0.049, z, 0.05, 0.048, 0.163, 0xe8dfb6);
      }
    }
    for (let j = -3; j <= 3; j++)
      for (let k = 0; k < 5; k++) {
        const x = 10 * s + j * 1.3;
        box(x, 1.12 + k * 0.54, -26.966, 1.25, 0.51, 0.088, 0x555b55);
        box(x + 0.12, 1.12 + k * 0.54, -26.915, 0.23, 0.041, 0.033, bronze);
      }
    for (let z of [-18, 18]) {
      const lamp = cylinder(
        scene,
        0xff3923,
        s * 7.08,
        3.13,
        z === 18 ? 16 : -16,
        0.14,
        0.24,
        false,
      );
      lamp.material = new T.MeshBasicMaterial({ color: 0xca4329 });
      lampHeads.push(lamp);
    }
  }
  // Teller hall insignia and vault bearings.
  for (const s of [-1, 1])
    label(scene, "M", 0, 1.66, s * 1.108, 7, 1.13, s < 0);
  const wheel = new T.Group();
  wheel.position.set(0, 0.46, -27.39);
  for (let j = 0; j < 4; j++)
    part(wheel, 0xeac080, 0, 0, 0, 0.09, 2.33, 0.13).rotation.z =
      (j * Math.PI) / 4;
  scene.add(wheel);
  const alarm = new T.PointLight(0xff3517, 0, 17, 1.55);
  alarm.position.set(0, 4.7, -23);
  scene.add(alarm);
  scene.userData.animate = (g) => {
    const power = g.loot ? 0.55 + 0.45 * Math.sin(g.time * 9) : g.progress;
    wheel.rotation.z = (g.loot ? 1 : g.progress) * Math.PI * 1.5;
    alarm.intensity = power * 43;
    lampHeads.forEach((l) =>
      l.material.color
        .setScalar(0.12)
        .setRGB(0.23 + power, 0.022 + power * 0.08, 0.017),
    );
  };
}
