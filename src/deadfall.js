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
  const snow = tiles[0]?.clone();
  if (snow) {
    snow.repeat.set(51, 51);
    snow.needsUpdate = true;
  }
  const ground = new T.PlaneGeometry(390, 390, 195, 195).rotateX(-Math.PI / 2);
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
    tint.push(l, l, l);
  }
  ground.setAttribute("color", new T.Float32BufferAttribute(tint, 3));
  ground.computeVertexNormals();
  const floor = new T.Mesh(
    ground,
    new T.MeshStandardMaterial({
      vertexColors: true,
      color: 0xe0e5ed,
      roughness: 0.91,
      map: snow || null,
      bumpMap: snow || null,
      bumpScale: 0.24,
    }),
  );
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
      box(0x453b32, x, y, z, w, h, d);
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
      band(truss, h * 0.5, 0.35, 0.8);
      band(frost, h * 0.5 + 0.22, 0.14, 1);
      box(dark, x + 1, y + 4, z, 2.6, 1.43, 3);
      box(frost, x + 1, y + 4.74, z, 2.7, 0.14, 3.1);
      continue;
    }
    if (k === "car") {
      band(0x943d29, -0.12, 0.94);
      box(0x2c424b, x, y + 0.49, z, w * 0.7, 0.64, d * 0.87);
      box(frost, x, y + 0.84, z, w * 0.72, 0.112, d * 0.9);
      for (let s of [-1, 1])
        for (let t of [-1, 1])
          box(
            dark,
            x + w * 0.315 * s,
            y - 0.39,
            z + d * 0.47 * t,
            0.51,
            0.6,
            0.5,
          );
      continue;
    }
    if (k === "rock") {
      box(0x5f686e, x, y, z, w, h, d, 0.06, -0.083, 0.048);
      band(frost, h * 0.49, 0.14);
      continue;
    }
    if (["desk", "timber", "beam", "supply"].includes(k)) {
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
  // Fir boughs use one mesh per level of detail, instanced across the valley.
  function tree(high) {
    const points = [],
      colors = [];
    const tri = (a, b, c, tint) => {
      points.push(...a, ...b, ...c);
      for (let j = 0; j < 3; j++) colors.push(...tint);
    };
    for (let j = 0; j < (high ? 18 : 9); j++) {
      const t = j / (high ? 18 : 9),
        n = high ? 12 : 6,
        y = 0.24 + 0.72 * t,
        r = 0.19 * (1 - t) + 0.023;
      for (let i = 0; i < n; i++) {
        const p = (a, h, f) => [Math.cos(a) * r * f, h, Math.sin(a) * r * f],
          a = ((i + j * 0.37) * TAU) / n;
        const A = p(a, y, 0.56),
          B = p(a + TAU / n, y, 0.56),
          D = p(a + Math.PI / n, y - 0.05 * rand(), 0.8 + rand() * 0.35);
        const C = [0, y + 0.123, 0];
        const color =
          rand() > 0.61 ? [0.42, 0.52, 0.55] : [0.018, 0.052, 0.049];
        tri(A, C, D, color);
        tri(D, C, B, color);
        if (high) tri(A, D, B, [0.019, 0.032, 0.035]);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }
  const obj = new T.Object3D(),
    wind = { value: 0 };
  for (const hi of [true, false]) {
    const trees = new T.MeshLambertMaterial({
      side: T.DoubleSide,
      vertexColors: true,
    });
    trees.onBeforeCompile = (s) => {
      s.uniforms.wind = wind;
      s.vertexShader =
        "uniform float wind;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n transformed.x+=.004*position.y*position.y*sin(1.5*wind+instanceMatrix[3].x);",
        );
    };
    const points = hi
      ? stands
      : Array.from({ length: 530 }, () => {
          const x = (rand() - 0.5) * 321,
            z = (rand() - 0.5) * 321;
          return Math.abs(z) > Math.abs(x)
            ? [x, Math.sign(z) * (96 + rand() * 58)]
            : [Math.sign(x) * (96 + rand() * 58), z];
        });
    const group = new T.InstancedMesh(tree(hi), trees, points.length);
    points.forEach(([x, z], i) => {
      const height = hi ? 12 + rand() * 7 : 10 + rand() * 21;
      obj.position.set(x, altitude(x, z) + (hi ? 0 : -2), z);
      obj.scale.setScalar(height);
      obj.rotation.set(0, rand() * TAU, 0);
      obj.updateMatrix();
      group.setMatrixAt(i, obj.matrix);
      if (!hi) box(0x373a32, x, 6, z, 0.47, 10, 0.47);
    });
    group.castShadow = hi;
    scene.add(group);
  }
  const cedar = tiles[1]?.clone();
  if (cedar) {
    cedar.repeat.set(2.2, 1);
    cedar.needsUpdate = true;
  }
  const materials = {
    body: new T.MeshLambertMaterial(),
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
      new T.BoxGeometry(),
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
    mesh.receiveShadow = mesh.castShadow = key === "body" || key === "wood";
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
    sky.position.set(g.players[id].x, 0, g.players[id].z);
    wind.value = g.time;
    drift.visible = q > 0;
    drift.position.set(3 * Math.sin(g.time * 0.57), -((g.time * 0.87) % 18), 0);
    panes.forEach((m, i) => (m.visible = !g.broken.includes(i)));
  };
  return scene;
}
