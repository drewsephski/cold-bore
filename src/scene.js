import { ambience } from "./environment.js";
import { detail } from "./detail.js";
import * as T from "three";
import { maps } from "./maps.js";
import { part, cylinder } from "./models.js";
function rng(seed) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
function surface(rand) {
  const a = document.createElement("canvas");
  a.width = a.height = 512;
  const c = a.getContext("2d");
  c.fillStyle = "#e5e5e5";
  c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 48000; i++) {
    c.fillStyle = rand() > 0.5 ? "#0001" : "#fff6";
    c.fillRect(rand() * 512, rand() * 512, rand() * 2 + 1, rand() * 3 + 1);
  }
  for (let i = 0; i < 330; i++) {
    c.fillStyle = "#342c2a0a";
    c.fillRect(rand() * 512, rand() * 512, rand() * 7, rand() * 120);
  }
  const tex = new T.CanvasTexture(a);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  return tex;
}
function label(scene, str, x, y, z, w, h, back = false, color = "#fff3c3") {
  const a = document.createElement("canvas");
  a.width = 1024;
  a.height = 160;
  const c = a.getContext("2d");
  c.fillStyle = color;
  c.font = "bold 118px Arial";
  c.textBaseline = "middle";
  c.textAlign = "center";
  c.fillText(str, 512, 82, 1000);
  const tex = new T.CanvasTexture(a);
  tex.colorSpace = T.SRGBColorSpace;
  const plane = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  plane.position.set(x, y, z);
  if (back) plane.rotation.y = Math.PI;
  scene.add(plane);
}
export function arena(mode) {
  const h = mode === "heist",
    scene = new T.Scene(),
    rand = rng(7281),
    wall = 0x888e89,
    snow = 0xe5edec,
    metal = 0x434e50,
    brass = 0xbd9045,
    stone = 0xbbb5a6,
    dark = 0x283237;
  scene.background = new T.Color(h ? 0xb1b7b8 : 0xb9ced4);
  scene.fog = new T.FogExp2(h ? 0xa59375 : 0xb3c7cc, h ? 0.008 : 0.0032);
  const blocks = [],
    lit = [];
  const box = (x, y, z, w, height, d, c, glow = false) => {
    (glow ? lit : blocks).push([x, y, z, w, height, d, c]);
  };
  const lamp = (...a) => box(...a, true);
  const sun = new T.DirectionalLight(h ? 0xffdda7 : 0xffebc8, h ? 1.55 : 2.3);
  sun.position.set(h ? 18 : 54, 52, h ? -12 : -28);
  scene.add(
    new T.HemisphereLight(
      h ? 0xfff4e2 : 0xe2f4ff,
      h ? 0xa58b73 : 0x8095a0,
      h ? 1.75 : 1.7,
    ),
    sun,
  );
  const roof = (x, z, w, d) => {
    box(x, -0.26, z, w, 0.5, d, wall);
    box(x, -0.012, z, w, 0.023, d, snow);
  };
  if (!h) {
    // Gradient sky, low winter sun, layered apartment blocks
    const sky = new T.Mesh(
      new T.SphereGeometry(540, 32, 16),
      new T.ShaderMaterial({
        uniforms: { clock: { value: 0 } },
        side: T.BackSide,
        depthWrite: false,
        vertexShader:
          "varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `
 uniform float clock;varying vec3 dir;
 void main(){
 vec3 ray=normalize(dir);float s=max(0.,dot(ray,normalize(vec3(.39,.19,-1.))));
 vec3 color=mix(vec3(.75,.83,.82),vec3(.112,.24,.34),smoothstep(-.05,.62,ray.y));
 vec2 uv=vec2(clock*.006,0.)+ray.xz/(.12+max(0.,ray.y));
 float vapor=sin(uv.x*3.+cos(uv.y*2.))*.5+sin(uv.y*6.+sin(uv.x*4.))*.25+sin(uv.y*12.+uv.x*2.)*.125;
 color+=.11*vapor*smoothstep(0.,.24,ray.y);
 color+=vec3(.65,.38,.16)*pow(s,18.)+vec3(1.,.85,.58)*pow(s,950.);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
      }),
    );
    scene.userData.sky = sky;
    scene.add(sky);
    for (let j = 0; j < 94; j++) {
      const a = rand() * Math.PI * 2,
        r = 125 + rand() * 200;
      const x = Math.cos(a) * r,
        z = Math.sin(a) * r,
        w = 10 + rand() * 24,
        top = rand() * 70 - 16;
      const tint = [0x485b64, 0x63757b, 0x758488, 0x394c56][j % 4];
      box(x, top / 2 - 40, z, w, 80 + top, 18, tint);
      box(x, top + 1, z, w * 0.72, 2, 12, tint);
      if (j % 3 === 0) {
        box(x, top + 6, z, 0.28, 12, 0.28, dark);
        lamp(x, top + 12, z, 0.55, 0.55, 0.55, 0xff4c27);
      }
      for (let k = 1; k <= 14; k++) {
        box(x, top - 3.35 * k, z, w + 0.06, 1.75, 18.09, 0x293d47);
        if (rand() < 0.45)
          box(
            x + w * (rand() - 0.5) * 0.78,
            top - 3.35 * k,
            z,
            2.5,
            1.65,
            18.16,
            0xffcb84,
            true,
          );
      }
      for (let k = -5; k <= 5; k++)
        box(x + k * w * 0.088, top - 24, z, 0.45, 48, 18.21, tint);
    }
    for (const s of [-1, 1]) {
      roof(0, s * 77.5, 52, 28);
      box(0, -40, s * 77.5, 51.8, 79.8, 27.7, wall);
      for (let j = 1; j <= 11; j++)
        box(0, -3.5 * j, s * 77.5, 51.9, 2.2, 27.9, 0x384f5b);
      for (let x = -25; x < 26; x += 3.5)
        box(x, -23, s * 77.5, 0.26, 45, 28.15, wall);
      for (let x = -24; x <= 24; x += 4)
        box(x, 0.003, s * 77.5, 0.022, 0.008, 26, 0x98a4a6);
      for (let z = 65; z <= 90; z += 4)
        box(0, 0.003, s * z, 51, 0.008, 0.025, 0x9ba4a1);
      for (let j = 0; j < 65; j++)
        box(
          (rand() - 0.5) * 50,
          0.002,
          s * (65 + rand() * 24),
          rand() * 2,
          0.003,
          rand() * 0.45,
          0xc2cdcf,
        );
      for (let j = 0; j < 7; j++)
        box((j - 3) * 9, -15, -49 + j * 15, 24, rand() * 14 + 4, 13, 0x616f72);
      // Service masts and aerials
      const x = s * 22,
        z = s * 86;
      for (let k = -1; k <= 1; k++) {
        box(x + k * 0.4, 7, z, 0.065, 14, 0.07, metal);
        for (let j = 0; j < 10; j++)
          box(x, 1.36 * j, z, 0.93, 0.055, 0.08, metal);
      }
      for (let k = 0; k < 3; k++)
        box(x - 0.48, 9 + k * 1.4, z, 0.28, 1.1, 0.44, wall);
      lamp(x, 14, z, 0.23, 0.24, 0.2, 0xff4725);
    }
    const particles = new T.BufferGeometry(),
      pts = [];
    for (let j = 0; j < 3400; j++)
      pts.push((rand() - 0.5) * 84, rand() * 35, (rand() - 0.5) * 185);
    particles.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    const snowflakes = new T.Points(
      particles,
      new T.PointsMaterial({
        size: 0.045,
        color: 0xffffff,
        transparent: true,
        opacity: 0.75,
      }),
    );
    scene.add(snowflakes);
    scene.userData.snow = snowflakes;
  } else {
    box(0, -0.13, 7, 32, 0.25, 52, stone);
    for (let j = -7; j <= 7; j++)
      for (let k = -9; k <= 16; k++)
        box(
          j * 2,
          0,
          k * 2,
          1.975,
          0.02,
          1.975,
          (j + k) % 2 ? 0xb4aa95 : 0xe6ddc5,
        );
    box(0, 0.014, 4.5, 4, 0.01, 47, 0x74382c);
    for (const s of [-1, 1]) {
      box(1.84 * s, 0.023, 4.5, 0.055, 0.014, 47, brass);
      box(8 * s, 9, 1, 1.98, 0.9, 65, dark);
      box(8 * s, 8.5, 1, 2, 0.12, 65, brass);
      for (let z = -28; z <= 28; z += 4) {
        box(15.65 * s, 5.3, z, 0.15, 6.8, 3.6, 0x364645);
        box(15.46 * s, 6, z, 0.2, 5, 0.086, brass);
        box(15.6 * s, 1, z, 0.21, 2, 3.67, dark);
        lamp(7.1 * s, 6.9, z, 0.3, 1.64, 0.3, 0xffdf99);
        box(7.1 * s, 9, z, 0.05, 3, 0.05, brass);
      }
    }
    for (let z = -30; z < 34; z += 4) {
      box(0, 11.8, z, 32, 0.64, 0.32, dark);
      lamp(0, 12.1, z, 13, 0.05, 4, 0xe4eeee);
    }
    for (let x = -16; x <= 16; x += 2) box(x, 11.9, 0, 0.18, 0.32, 67, dark);
    box(0, 12.23, 0, 32, 0.1, 68, 0x554b3f);
    label(scene, "M E R I D I A N", 0, 8, -30.39, 17, 2.3);
    label(scene, "E X I T", 0, 5.6, 32.25, 5, 1.05, true, "#91ffd3");
    for (let x = -6; x <= 6; x += 2) box(x, 4, 32.39, 0.11, 8, 0.13, brass);
    for (let j = 0; j < 5; j++) box(0, 1 + j * 2, 32.39, 12, 0.1, 0.12, brass);
    for (let s of [-1, 1]) lamp(2.85 * s, 0.03, 30, 0.09, 0.03, 4.8, 0x5effc9);
    for (const [r, z, c] of [
      [2.8, -27.96, brass],
      [2.63, -27.84, dark],
      [2.42, -27.74, metal],
      [1.31, -27.64, brass],
      [1.15, -27.6, dark],
      [0.39, -27.51, brass],
    ])
      cylinder(scene, c, 0, 0.46, z, r, 0.14);
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8;
      cylinder(
        scene,
        brass,
        2.17 * Math.sin(a),
        0.46 + 2.17 * Math.cos(a),
        -27.59,
        0.105,
        0.22,
      );
    }
  }
  for (const { x, z, w, d, h: y, kind } of maps[mode].boxes) {
    const shell = {
      marble: stone,
      monument: dark,
      vault: dark,
      column: stone,
      box: 0x6f5941,
      counter: 0x654638,
      glass: 0x75949b,
      crate: 0x635c46,
      vent: 0x627278,
      shed: 0x767d7a,
    };
    const lower = h && (z <= -24 || kind === "marble") ? 2.4 : 0;
    box(
      x,
      (y - lower) / 2,
      z,
      w,
      y + lower,
      d,
      kind === "rail" ? dark : (shell[kind] ?? wall),
    );
    if (kind === "rail") box(x, y + 0.025, z, 0.34, 0.07, 1, brass);
    const band = (at, height, col, extra = 0.04) =>
      box(x, at, z, w + extra, height, d + extra, col);
    if (!h) {
      band(y, 0.068, snow, 0.13);
      band(0.09, 0.16, metal);
      // Soft contact shadow
      for (let n = 0; n < 3; n++)
        box(
          x - 0.11 + n * 0.035,
          0.007 + n * 0.002,
          z + 0.06,
          w + 0.47 - n * 0.15,
          0.002,
          d + 0.38 - n * 0.12,
          [0xbecbd0, 0x9daeb6, 0x889ba6][n],
        );
    }
    if (kind === "column" || kind === "monument") {
      band(0.39, 0.8, dark, 0.24);
      band(0.8, 0.09, brass, 0.28);
      band(y - 0.2, 0.4, brass, 0.28);
      band(y - 0.52, 0.18, dark, 0.17);
    }
    if (kind === "counter" || kind === "box") {
      band(0.12, 0.2, dark);
      band(y - 0.15, 0.08, brass);
      band(y, 0.06, stone, 0.17);
    }
    if (kind === "crate" || kind === "box") {
      for (const side of [-1, 1])
        box(
          x + side * w * 0.365,
          y * 0.51,
          z,
          0.095,
          y * 1.02,
          d + 0.055,
          dark,
        );
      band(0.18, 0.06, metal);
      band(y - 0.17, 0.06, metal);
    }
    if (kind === "vent") {
      for (let j = 0; j < 10; j++) band(0.45 + j * 0.129, 0.065, 0x27373b);
      band(y - 0.12, 0.12, metal);
      for (let s of [-1, 0, 1])
        box(x + w * s * 0.42, y / 2, z, 0.116, y, d + 0.15, metal);
    }
    if (kind === "shed") {
      for (let i = -2.9; i < 3; i += 0.32)
        box(x + i, y / 2, z, 0.045, y, d + 0.04, 0x999e96);
      for (const s of [-1, 1]) {
        box(x - 1, 1.31, z + s * (d / 2 + 0.04), 1.56, 2.62, 0.065, metal);
        lamp(x - 1, 2.95, z + s * (d / 2 + 0.13), 1.1, 0.09, 0.16, 0xffc570);
        box(x + 1, 1.9, z + s * (d / 2 + 0.045), 1.48, 1.45, 0.08, 0xb84820);
        label(
          scene,
          z > 0 ? "01" : "02",
          x + 1,
          1.9,
          z + s * (d / 2 + 0.094),
          6,
          1.2,
          s < 0,
        );
      }
    }
    if (kind === "parapet" && w > 10)
      for (let k = -24; k <= 24; k += 4)
        box(k, y / 2, z, 0.04, y, d + 0.03, metal);
  }
  detail(scene, h, box, lamp, label, rand);
  ambience(scene, h, box, lamp, label, rand, sun);
  for (const [list, mat] of [
    [blocks, new T.MeshLambertMaterial({ map: surface(rand) })],
    [lit, new T.MeshBasicMaterial()],
  ]) {
    const mesh = new T.InstancedMesh(new T.BoxGeometry(), mat, list.length);
    const obj = new T.Object3D();
    list.forEach(([x, y, z, w, height, d, color], i) => {
      obj.position.set(x, y, z);
      obj.scale.set(w, height, d);
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
      mesh.setColorAt(i, new T.Color(color));
    });
    mesh.receiveShadow = list === blocks;
    scene.add(mesh);
  }
  return scene;
}
