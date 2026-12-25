import { snowMaterial, occlusion, trail } from "./snow.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import * as T from "three";
import { altitude, resort, stands, windows } from "./resort.js";
import { tiles } from "./fieldkit.js";
const TAU = Math.PI * 2;
let skyline;
export function deadfall(rand, label) {
  const scene = new T.Scene(),
    sun = new T.DirectionalLight(0xffdbaf, 2.84);
  scene.background = new T.Color(0xccdeeb);
  scene.fog = new T.FogExp2(0xbbcbd5, 0.00335);
  sun.position.set(94, 67, -52);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00019;
  sun.shadow.normalBias = 0.043;
  Object.assign(sun.shadow.camera, {
    left: -127,
    right: 127,
    top: 122,
    bottom: -122,
    near: 0.1,
    far: 334,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;
  scene.add(new T.HemisphereLight(0xddeaff, 0xb9bbcc, 1.62), sun);
  skyline ??= new T.TextureLoader().load("summit.webp");
  skyline.wrapS = T.MirroredRepeatWrapping;
  skyline.colorSpace = T.SRGBColorSpace;
  const sky = new T.Mesh(
    new T.SphereGeometry(490, 48, 24),
    new T.ShaderMaterial({
      uniforms: { skyline: { value: skyline } },
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        "varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `uniform sampler2D skyline;varying vec3 dir;
 void main(){vec3 d=normalize(dir);float u=atan(d.x,-d.z)/3.14159265;
 float y=.217+asin(clamp(d.y,-1.,1.))*1.04;
 vec3 c=texture2D(skyline,vec2(u+.41,clamp(y,0.,1.))).rgb;
 float halo=max(0.,dot(d,normalize(vec3(.81,.39,-.6))));
 c+=vec3(1.,.65,.34)*(.17*pow(halo,16.)+.38*pow(halo,120.)+1.6*pow(halo,1000.));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  );
  scene.add(sky);
  const ground = new T.PlaneGeometry(392, 392, 196, 196).rotateX(-Math.PI / 2);
  const pos = ground.attributes.position;
  const tint = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      r = Math.max(Math.abs(x), Math.abs(z));
    const y =
      altitude(x, z) +
      Math.max(0, r - 93) *
        (0.138 + 0.094 * Math.sin(x * 0.134) * Math.cos(z * 0.107));
    pos.setY(i, y);
    const l =
      0.94 +
      0.042 * Math.sin(x * 1.53 + z * 0.36) -
      0.07 * Math.max(0, Math.sin(z * 0.076));
    const ambient = occlusion(x, z) * l;
    tint.push(ambient, ambient, ambient);
  }
  ground.setAttribute("color", new T.Float32BufferAttribute(tint, 3));
  ground.computeVertexNormals();
  const floor = new T.Mesh(ground, snowMaterial());
  const tracks = trail(scene);
  floor.receiveShadow = true;
  scene.add(floor);
  const dark = 0x232c32,
    truss = 0x38444a,
    wood = 0xa16440,
    frost = 0xe6eff7,
    red = 0xad3e20,
    amber = 0xffbc65;
  const batches = {},
    add = (key, c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) =>
      (batches[key] ??= []).push([c, x, y, z, w, h, d, ry, rx, rz]);
  const box = (...args) => add("body", ...args);
  const glow = (...args) => add("light", ...args);
  const shade = (x, y, z, w, d) =>
    add("shade", 0x182539, x, y + 0.035, z, w, 0.009, d);
  for (const b of resort) {
    const { x, y, z, w, h, d, kind: k } = b;
    const wide = w > d;
    const band = (c, dy, thick, margin = 0.04) =>
      box(c, x, y + dy, z, w + margin, thick, d + margin);
    if (!b.base) shade(x, altitude(x, z), z, w + 0.82, d + 0.82);
    if (k === "fir") {
      box(0x453b32, x, y - h * 0.33, z, w * 0.77, h * 0.34, d * 0.77);
      continue;
    }
    if (k === "hotel") {
      box(0x654d3f, x, y, z, w, h, d);
      for (let n = 0; n < 2; n++) {
        const yy = y - 1.78 + n * 3.24;
        for (let m = -4; m <= 4; m++) {
          const u = m * 2.05;
          for (const s of [-1, 1]) {
            const X = x + (wide ? u : s * (w * 0.5 + 0.02)),
              Z = z + (wide ? s * (d * 0.5 + 0.02) : u);
            const pane = rand() < 0.14 ? glow : box;
            pane(
              pane === glow ? 0xf5ae68 : 0x30434d,
              X,
              yy,
              Z,
              wide ? 1.84 : 0.08,
              2.28,
              wide ? 0.08 : 1.84,
            );
            box(
              dark,
              X,
              yy,
              Z,
              wide ? 0.055 : 0.123,
              2.3,
              wide ? 0.123 : 0.055,
            );
          }
        }
        band(dark, yy - y - 1.38, 0.24, 0.9);
        band(frost, yy - y - 1.23, 0.08, 1);
      }
      for (let i = -3; i <= 3; i++)
        for (const side of [-1, 1])
          for (let j of [-1, 1]) {
            const a = wide ? x + side * (w * 0.5 + 0.01) : x + i * 2.01;
            const b = wide ? z + i * 2.01 : z + side * (d * 0.5 + 0.01);
            const yy = y + j * 1.62;
            const panel = rand() < 0.17 ? glow : box;
            panel(
              panel === glow ? 0xffbb77 : 0x263e4c,
              a,
              yy,
              b,
              wide ? 0.072 : 1.74,
              2.12,
              wide ? 1.74 : 0.072,
            );
            box(dark, a, yy, b, wide ? 0.12 : 0.052, 2.14, wide ? 0.052 : 0.12);
          }
      band(truss, h * 0.5, 0.35, 0.8);
      band(frost, h * 0.5 + 0.22, 0.14, 1);
      box(dark, x + 1, y + 4, z, 2.6, 1.43, 3);
      box(frost, x + 1, y + 4.74, z, 2.7, 0.14, 3.1);
      continue;
    }
    if (k === "car") {
      const yaw = wide ? 0 : Math.PI / 2;
      function vehicle(key, color, u, v, r, W, H, D) {
        add(
          key,
          color,
          x + (wide ? u : r),
          y + v,
          z + (wide ? r : -u),
          W,
          H,
          D,
          yaw,
        );
      }
      const paint = 0x533c34;
      vehicle("auto", paint, 0, -0.055, 0, 4.68, 0.72, 1.94);
      vehicle("auto", 0x1d292f, -0.2, 0.373, 0, 3.19, 0.61, 1.81);
      vehicle("auto", frost, -0.23, 0.678, 0, 2.91, 0.086, 1.83);
      vehicle("auto", frost, 1.82, 0.288, 0, 0.99, 0.049, 1.85);
      for (const s of [-1, 1]) {
        vehicle("body", dark, s * 2.33, -0.197, 0, 0.1, 0.23, 1.88);
        vehicle("body", dark, s * 2.344, 0.061, 0, 0.09, 0.23, 0.76);
        vehicle("body", paint, -0.27, 0.428, 0.907 * s, 0.117, 0.5, 0.057);
        vehicle("auto", paint, 0.98, 0.317, 1.013 * s, 0.26, 0.145, 0.218);
        vehicle("body", dark, 0, -0.302, 0.97 * s, 4.4, 0.083, 0.067);
        for (const t of [-1, 1]) {
          vehicle(
            "tire",
            0x161a1e,
            s * 1.48,
            -0.322,
            0.89 * t,
            0.74,
            0.28,
            0.74,
          );
          vehicle(
            "tire",
            0x717574,
            s * 1.48,
            -0.322,
            1.038 * t,
            0.43,
            0.045,
            0.43,
          );
          vehicle("tire", dark, s * 1.48, -0.322, 1.064 * t, 0.21, 0.048, 0.21);
          vehicle(
            "auto",
            s === 1 ? 0xb4c0c0 : 0x7b2720,
            s * 2.3,
            0.069,
            0.66 * t,
            0.109,
            0.19,
            0.435,
          );
          vehicle(
            "body",
            dark,
            s * 0.93,
            -0.017,
            0.979 * t,
            0.24,
            0.048,
            0.044,
          );
        }
      }
      continue;
    }
    if (k === "rock") {
      add(
        "stone",
        0x596365,
        x,
        y,
        z,
        w * 1.19,
        h * 1.16,
        d * 1.17,
        0.084,
        -0.03,
        0.11,
      );
      add(
        "stone",
        frost,
        x,
        y + h * 0.289,
        z,
        w * 1.04,
        h * 0.65,
        d * 1.08,
        0.084,
        -0.03,
        0.11,
      );
      continue;
    }
    if (k === "sofa") {
      for (let i = -1; i <= 1; i++)
        add(
          "auto",
          0x4e4439,
          x + (wide ? i * 0.64 : 0),
          y - 0.12,
          z + (wide ? 0 : i * 0.64),
          wide ? 0.65 : d * 0.52,
          0.37,
          wide ? w * 0.52 : 0.65,
        );
      add(
        "auto",
        0x3c342e,
        x + (wide ? 0 : 0.36),
        y + 0.085,
        z + (wide ? 0.36 : 0),
        wide ? w : 0.34,
        0.86,
        wide ? 0.34 : d,
        0,
        0,
        0,
      );
      band(dark, -0.42, 0.2);
      continue;
    }
    if (k === "desk") {
      band(0x473629, h * 0.49, 0.087, 0.15);
      for (let i = 0; i < 3; i++)
        box(
          0xddd8cb,
          x + 0.027 * i,
          y + h * 0.5 + 0.07 + i * 0.02,
          z,
          0.31,
          0.023,
          0.23,
          i * 0.19,
        );
    }
    if (k === "wall" || k === "column")
      add("cement", 0xbec5cc, x, y, z, w, h, d);
    else if (["desk", "timber", "beam", "supply"].includes(k)) {
      add("wood", k === "beam" ? 0x745d48 : 0xf5d7bc, x, y, z, w, h, d);
    } else
      band(
        k === "sofa" ? 0x39403d : k === "column" ? 0x858583 : 0x787f83,
        0,
        h,
        0,
      );
    if (k === "column") {
      band(0xd29232, -1.36, 0.85);
      for (let n = 0; n < 3; n++) band(dark, -1.61 + n * 0.24, 0.095, 0.055);
    } else if (k === "roof") {
      band(frost, h * 0.5, 0.17, 0.18);
      const base = y - h / 2 - 4.4;
      if (Math.min(w, d) >= 15) {
        const lodge = Math.max(w, d) > 18;
        add(
          lodge ? "wood" : "cement",
          lodge ? 0xbd9679 : 0x777b7c,
          x,
          base + 0.027,
          z,
          w - 0.55,
          0.054,
          d - 0.55,
        );
        for (const s of [-1, 1]) {
          for (let j = 0; j < 5; j++) {
            const a = -6 + j * 3;
            box(
              truss,
              x + (wide ? a : s * 3),
              y - 0.38,
              z + (wide ? s * 3 : a),
              wide ? 0.11 : 5.76,
              0.21,
              wide ? 5.76 : 0.11,
            );
          }
        }
      }
      band(dark, -0.201, 0.18, 0.22);
      for (let s of [-1, 1]) {
        glow(0xffc881, x + s * 3, y - 0.34, z, 2.27, 0.09, 0.18);
        box(dark, x + s * 3, y - 0.28, z, 2.4, 0.086, 0.28);
      }
      shade(x, y - h / 2 - 4.4, z, w, d);
    } else if (k === "supply") {
      for (let s of [-1, 1]) {
        box(truss, x + w * 0.32 * s, y, z, 0.14, h + 0.04, d + 0.059);
        band(truss, s * h * 0.4, 0.095, 0.07);
      }
      band(frost, h / 2, 0.116, 0.09);
      box(red, x, y, z, w + 0.11, 0.19, d + 0.12);
    } else if (k === "wall") band(frost, h / 2, 0.15, 0.08);
  }
  // Metal snow fencing and an illuminated communications relay above the pass.
  for (const s of [-1, 1]) {
    const x = s * 51,
      z = -102;
    for (let j = 0; j < 14; j++) {
      const w = 3.1 - j * 0.128,
        y = 4 + j * 2.4;
      for (let k of [-1, 1]) {
        box(truss, x + k * w, y, z, 0.17, 2.61, 0.16, 0, 0, k * 0.053);
        box(
          truss,
          x,
          y,
          z,
          0.093,
          Math.hypot(2 * w, 2.4),
          0.095,
          0,
          0,
          Math.atan2(w * 2, 2.4) * k,
        );
      }
      if (j % 4 === 0) glow(0xff5529, x, y + 1.1, z, 0.34, 0.19, 0.34);
    }
    box(truss, x, 37, z, 0.23, 7, 0.22);
    glow(0xff6133, x, 40.5, z, 0.41, 0.36, 0.41);
    for (let j = 0; j < 3; j++)
      box(frost, x - 0.9, 33 + j * 1.9, z, 0.66, 1.36, 0.48);
    for (let j = 0; j < 34; j++) {
      const u = 2.45 * j - 39;
      box(dark, u, 4.55, s * 90, 0.17, 1.58, 0.13);
      for (let i = 0; i < 3; i++)
        box(
          i === 2 ? red : truss,
          u,
          4.37 + i * 0.4,
          s * 90,
          2.49,
          0.14,
          0.096,
        );
    }
  }
  const panes = windows.map((b) => {
    const mesh = new T.Mesh(
      new T.BoxGeometry(b.w, b.h, b.d),
      new T.MeshBasicMaterial({
        color: 0x6599a5,
        transparent: true,
        opacity: 0.19,
        depthWrite: false,
      }),
    );
    mesh.position.set(b.x, b.y, b.z);
    scene.add(mesh);
    return mesh;
  });
  for (const s of [-1, 1]) {
    label(
      scene,
      "D E A D F A L L",
      -17 * s,
      8.31,
      57.88 * s,
      13.5,
      0.94,
      s === 1,
    );
    label(scene, "P   /   02", 26 * s, 8.36, 59.83 * s, 6, 0.74, s === 1);
  }
  // Ice ribbon and low wooden crossing on the valley floor
  for (let i = -33; i <= 33; i++) {
    const x = 7 + Math.sin(i * 0.21) * 2;
    add("ice", 0x7397a6, x, 0.011, i, 6, 0.016, 1.05);
    for (let s of [-1, 1]) box(frost, x + 3 * s, 0.06, i, 0.4, 0.16, 1.15);
  }
  for (let i = 0; i < 24; i++)
    add("wood", 0xe5b686, 2 + i * 0.412, 0.063, 0, 0.4, 0.085, 3.7);
  // Gondola line outside the playable ridge
  for (let k = -5; k <= 5; k++) {
    const x = k * 25;
    if (k % 2 === 0) {
      box(truss, x, 14, -99, 1.2, 23, 1.2);
      box(dark, x, 25, -99, 1, 0.64, 9);
      box(truss, x, 25.5, -99, 0.064, 0.075, 4);
      glow(amber, x, 26, -99, 0.245, 0.32, 0.245);
    }
    for (let s of [-1, 1]) {
      const z = -99 + s * 3;
      box(dark, x, 25.35, z, 25, 0.047, 0.051);
      if (k % 2 !== 0) {
        box(truss, x, 23.81, z, 0.15, 3, 0.124);
        box(red, x, 21.5, z, 3.6, 2.7, 2.41);
        box(0x1a323d, x, 21.77, z, 3.66, 1.41, 2.45);
        box(frost, x, 22.91, z, 3.81, 0.23, 2.62);
        for (const i of [-1, 0, 1])
          box(dark, x + i * 1.61, 21.75, z, 0.091, 1.48, 2.5);
      }
    }
  }
  // Alpha-tested radial bough cards give close trees depth. Distant
  // treelines need only two crossed planes, with shared wind deformation.
  const obj = new T.Object3D(),
    wind = { value: 0 };
  const spruce = new T.TextureLoader().load(
    "spruce.webp",
    () => (sun.shadow.needsUpdate = true),
  );
  spruce.colorSpace = T.SRGBColorSpace;
  const canopy = new T.MeshBasicMaterial({
    map: spruce,
    alphaTest: 0.42,
    side: T.DoubleSide,
  });
  canopy.onBeforeCompile = (s) => {
    s.uniforms.wind = wind;
    s.vertexShader =
      "uniform float wind;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n transformed.x+=.005*position.y*position.y*sin(wind*1.43+instanceMatrix[3].x);",
      );
  };
  for (const hi of [true, false]) {
    const points = hi
      ? stands
      : Array.from({ length: 310 }, () => {
          const x = (rand() - 0.5) * 321,
            z = (rand() - 0.5) * 321;
          return Math.abs(z) > Math.abs(x)
            ? [x, Math.sign(z) * (96 + rand() * 62)]
            : [Math.sign(x) * (96 + rand() * 62), z];
        });
    const count = hi ? 4 : 2,
      mesh = new T.InstancedMesh(
        new T.PlaneGeometry(0.465, 1, 1, 4).translate(0, 0.5, 0),
        canopy,
        count * points.length,
      );
    points.forEach(([x, z], i) => {
      const height = hi ? 11 + rand() * 5 : 14 + rand() * 16,
        base = rand() * TAU;
      obj.position.set(x, altitude(x, z) + (hi ? 0 : -2), z);
      for (let j = 0; j < count; j++) {
        obj.scale.set(
          height * (0.71 + rand() * 0.34),
          height * (1 - 0.037 * j),
          height,
        );
        obj.rotation.set(0, base + (j * Math.PI) / count, 0);
        obj.updateMatrix();
        mesh.setColorAt(
          i * count + j,
          new T.Color(hi ? 0xf1f8ff : 0xc4e1f7).multiplyScalar(
            0.74 + rand() * 0.43,
          ),
        );
        mesh.setMatrixAt(i * count + j, obj.matrix);
      }
    });
    mesh.castShadow = hi;
    scene.add(mesh);
  }
  const cedar = tiles[1]?.clone();
  if (cedar) {
    cedar.repeat.set(2.2, 1);
    cedar.needsUpdate = true;
  }
  const steel = tiles[2]?.clone();
  if (steel) {
    steel.colorSpace = T.NoColorSpace;
    steel.needsUpdate = true;
  }
  const cement = new T.MeshStandardMaterial({
    map: tiles[7] || null,
    normalMap: tiles[8] || null,
    roughnessMap: tiles[9] || null,
    color: new T.Color().setScalar(1.88),
    roughness: 0.93,
  });
  const stone = cement.clone();
  const materials = {
    cement,
    stone,
    auto: new T.MeshStandardMaterial({ roughness: 0.47, metalness: 0.1 }),
    tire: new T.MeshLambertMaterial(),
    body: new T.MeshLambertMaterial({
      map: steel || null,
      color: new T.Color().setScalar(2.55),
    }),
    shade: new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.19,
      depthWrite: false,
    }),
    wood: new T.MeshStandardMaterial({
      map: cedar || null,
      bumpMap: cedar || null,
      bumpScale: 0.04,
    }),
    light: new T.MeshBasicMaterial({ toneMapped: false }),
    ice: new T.MeshStandardMaterial({ roughness: 0.16, metalness: 0.28 }),
  };
  for (const [key, parts] of Object.entries(batches)) {
    const mesh = new T.InstancedMesh(
      key === "stone"
        ? new T.DodecahedronGeometry(0.5, 1)
        : key === "auto"
          ? new RoundedBoxGeometry(1, 1, 1, 1, 0.115)
          : key === "tire"
            ? new T.CylinderGeometry(0.5, 0.5, 1, 16).rotateX(Math.PI / 2)
            : new T.BoxGeometry(),
      materials[key],
      parts.length,
    );
    parts.forEach(([c, x, y, z, w, h, d, ry, rx, rz], j) => {
      obj.position.set(x, y, z);
      obj.scale.set(w, h, d);
      obj.rotation.set(rx, ry, rz);
      obj.updateMatrix();
      mesh.setMatrixAt(j, obj.matrix);
      mesh.setColorAt(j, new T.Color(c));
    });
    mesh.receiveShadow = mesh.castShadow = [
      "body",
      "wood",
      "stone",
      "auto",
      "cement",
      "tire",
    ].includes(key);
    scene.add(mesh);
  }
  const flakes = new T.BufferGeometry();
  flakes.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      Array.from({ length: 5500 }, () => [
        (rand() - 0.5) * 213,
        rand() * 37,
        (rand() - 0.5) * 213,
      ]).flat(),
      3,
    ),
  );
  const drift = new T.Points(
    flakes,
    new T.PointsMaterial({
      size: 0.047,
      color: 0xffffff,
      transparent: true,
      opacity: 0.67,
      depthWrite: false,
    }),
  );
  scene.add(drift);
  scene.userData.animate = (g, q, id) => {
    tracks(g);
    const size = q >= 2 ? 2048 : 1024;
    if (size !== sun.shadow.mapSize.x) {
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
      sun.shadow.mapSize.set(size, size);
      sun.shadow.needsUpdate = true;
    }
    if (sun.shadow.autoUpdate !== (q === 3)) {
      sun.shadow.autoUpdate = q === 3;
      sun.shadow.needsUpdate = true;
    }
    sky.position.set(g.players[id].x, 0, g.players[id].z);
    wind.value = g.time;
    drift.visible = q > 0;
    drift.position.set(3 * Math.sin(g.time * 0.57), -((g.time * 0.87) % 18), 0);
    panes.forEach((m, i) => (m.visible = !g.broken.includes(i)));
  };
  return scene;
}
