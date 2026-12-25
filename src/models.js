import {
  fieldKit,
  loadGun,
  operator,
  animateGun,
  animateOperator,
} from "./fieldkit.js";
import { trousers } from "./rig.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const bevel = new RoundedBoxGeometry(1, 1, 1, 1, 0.12);
function fabric() {
  const pixels = new Uint8Array(64 * 64 * 4);
  for (let i = 0; i < 4096; i++) {
    const v =
      211 +
      Math.round(
        14 * Math.sin(((i % 64) + Math.floor(i / 64)) * 1.57) +
          16 * Math.cos(i * 2.15),
      );
    pixels.set([v, v, v, 255], 4 * i);
  }
  const tex = new T.DataTexture(pixels, 64, 64);
  tex.needsUpdate = true;
  tex.magFilter = T.LinearFilter;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipMapLinearFilter;
  return tex;
}
const woven = fabric();
import { floorY } from "./maps.js";
import * as T from "three";
const cube = new T.BoxGeometry(),
  round = new T.SphereGeometry(1, 16, 12),
  tube = new T.CylinderGeometry(1, 1, 1, 24);
const materials = new Map();
export function part(parent, color, x, y, z, w, h, d, geometry = cube) {
  let mat = materials.get(color);
  if (!mat) {
    mat = new T.MeshStandardMaterial({
      color,
      roughness: 0.72,
      metalness: 0.16,
    });
    if (
      [0x53594c, 0x393d31, 0x4a5146, 0x4c5044, 0x282c28, 0x24292a].includes(
        color,
      )
    ) {
      mat.map = woven;
      mat.bumpMap = woven;
      mat.bumpScale = 0.013;
      mat.metalness = 0;
    }
    if ([0x333c41, 0x3d4549, 0x575f5e].includes(color)) {
      mat.metalness = 0.48;
      mat.roughness = 0.32;
    }
    materials.set(color, mat);
  }
  const m = new T.Mesh(
    geometry === cube && Math.min(w, h, d) > 0.048 ? bevel : geometry,
    mat,
  );
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  parent.add(m);
  return m;
}
export function cylinder(parent, col, x, y, z, r, length, axial = true) {
  const m = part(parent, col, x, y, z, r, length, r, tube);
  if (axial) m.rotation.x = Math.PI / 2;
  return m;
}
// Batch only rigid siblings with identical geometry and materials. The bolt,
// magazine, skeleton and support hand keep their own animation transforms.
function batch(group, exclude = []) {
  const buckets = new Map();
  for (const part of group.children) {
    if (
      !part.isMesh ||
      part.isInstancedMesh ||
      part.isSkinnedMesh ||
      exclude.includes(part)
    )
      continue;
    const key = part.geometry.id + "/" + part.material.id;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(part);
  }
  for (const parts of buckets.values()) {
    if (parts.length < 2) continue;
    const first = parts[0];
    const copies = new T.InstancedMesh(
      first.geometry,
      first.material,
      parts.length,
    );
    parts.forEach((mesh, i) => {
      mesh.updateMatrix();
      copies.setMatrixAt(i, mesh.matrix);
      group.remove(mesh);
    });
    group.add(copies);
  }
  return group;
}
export function gun(arms = true) {
  const rifle = new T.Group();
  const body = 0x52574b,
    black = 0x191e22,
    gunmetal = 0x333c41,
    ring = 0x575f5e;
  const box = (...args) => part(rifle, ...args),
    pipe = (...args) => cylinder(rifle, ...args);
  box(body, 0, 0, -0.45, 0.088, 0.12, 0.84);
  box(black, 0, 0.062, -0.42, 0.073, 0.028, 0.7);
  box(body, 0, -0.02, -0.03, 0.106, 0.17, 0.29);
  rifle.userData.mag = box(black, 0, -0.11, -0.35, 0.074, 0.16, 0.12);
  pipe(gunmetal, 0, 0.02, -1.02, 0.025, 0.5);
  pipe(black, 0, 0.02, -1.31, 0.045, 0.28);
  for (let j = 0; j < 8; j++)
    pipe(gunmetal, 0, 0.02, -1.245 - j * 0.018, 0.046, 0.005);
  for (let j = 0; j < 22; j++)
    box(gunmetal, 0, 0.082, -0.15 - j * 0.028, 0.086, 0.012, 0.015);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 9; j++)
      box(black, 0.044 * side, 0.008, -0.51 - j * 0.04, 0.004, 0.032, 0.027);
    for (const z of [-0.18, -0.39]) {
      box(black, side * 0.022, 0.118, z, 0.026, 0.088, 0.05);
      box(ring, side * 0.035, 0.109, z, 0.015, 0.015, 0.015);
    }
  }
  const sy = 0.16;
  pipe(black, 0, sy, -0.32, 0.052, 0.5);
  pipe(gunmetal, 0, sy, -0.53, 0.081, 0.17);
  for (const z of [-0.61, -0.5, -0.4, -0.19, -0.12, -0.1, -0.065])
    pipe(black, 0, sy, z, z < -0.49 ? 0.084 : 0.069, 0.019);
  pipe(black, 0, sy, -0.098, 0.08, 0.12);
  pipe(ring, 0, sy, -0.04, 0.078, 0.008);
  pipe(black, 0, sy, -0.036, 0.071, 0.009);
  const lens = pipe(0x183743, 0, sy, -0.03, 0.063, 0.005);

  // Tinted optics with a reflected horizon and light catching the rim.
  lens.material = new T.ShaderMaterial({
    vertexShader: `varying vec3 v;
      void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 v;
      void main(){
        vec2 p=vec2(v.x,-v.z);
        float r=length(p);
        float a=smoothstep(.03,.41,p.y+p.x*.23);
        vec3 c=mix(vec3(.003,.008,.011),vec3(.047,.095,.108),a);
        c+=vec3(.31,.18,.073)*pow(max(0.,1.-length(p-vec2(-.51,.4))),5.);
        c+=vec3(.06,.12,.16)*smoothstep(.64,.96,r);
        c+=vec3(.3,.25,.16)*smoothstep(.95,.99,r);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`,
  });
  for (let j = 0; j < 44; j++) {
    const t = (j * 2 * Math.PI) / 44;
    box(
      gunmetal,
      0.08 * Math.sin(t),
      sy + 0.08 * Math.cos(t),
      -0.12,
      0.006,
      0.006,
      0.048,
    );
  }
  pipe(gunmetal, 0, 0.222, -0.28, 0.046, 0.095, false);
  pipe(black, 0, 0.258, -0.28, 0.053, 0.039, false);
  pipe(black, 0.056, sy, -0.28, 0.043, 0.08).rotation.z = Math.PI / 2;
  for (let j = 0; j < 25; j++) {
    const a = (j * 2 * Math.PI) / 25;
    box(
      j % 5 === 0 ? 0xf5ebcb : ring,
      0.053 * Math.sin(a),
      0.254,
      -0.28 + 0.053 * Math.cos(a),
      0.003,
      j % 5 === 0 ? 0.018 : 0.009,
      0.003,
    );
  }
  const bolt = new T.Group();
  rifle.add(bolt);
  part(bolt, gunmetal, 0.078, 0.054, -0.2, 0.12, 0.018, 0.018);
  part(bolt, black, 0.132, 0.054, -0.2, 0.033, 0.03, 0.03, round);
  rifle.userData.bolt = bolt;
  if (arms) {
    const start = rifle.children.length;
    const sleeve = box(0x4c5044, -0.19, -0.23, -0.39, 0.129, 0.142, 0.5);
    sleeve.rotation.set(0.69, -0.67, 0.2);
    box(black, -0.075, -0.117, -0.528, 0.13, 0.13, 0.14, round);
    for (let i = 0; i < 4; i++)
      box(
        0x272f2d,
        0.048,
        -0.038,
        -0.51 - i * 0.033,
        0.026,
        0.069,
        0.017,
        round,
      );
    hands(rifle, start);
    box(black, 0.09, -0.117, -0.12, 0.092, 0.115, 0.16, round);
    for (let i = 0; i < 3; i++)
      box(
        0x343c36,
        0.134,
        -0.115,
        -0.15 + i * 0.043,
        0.05,
        0.055,
        0.021,
        round,
      );
  }
  return batch(rifle, [rifle.userData.mag]);
}
// Each model's local -Z axis points toward the muzzle. The optic center is
// recorded for a continuous shoulder-to-sight camera transition.
export function firearm(slot, arms = true) {
  if (fieldKit) return loadGun(slot, arms);
  if (slot === 2) return gun(arms);
  const root = new T.Group(),
    pistol = slot === 1,
    wood = slot === 3;
  const ink = 0x181c20,
    steel = 0x3d4549,
    grip = 0x282d2c,
    trim = 0x676b67,
    glove = 0x282c28;
  const box = (...args) => part(root, ...args),
    pipe = (...args) => cylinder(root, ...args);
  const body = wood ? 0x63341e : 0x4a493b;
  const sleeve = (x, y, z, w, h, d, a, b) => {
    const m = box(0x4a5146, x, y, z, w, h, d);
    m.rotation.set(a, b, 0);
    return m;
  };
  const mag = new T.Group();
  root.add(mag);
  root.userData.mag = mag;
  const magPart = (...args) => part(mag, ...args);
  if (pistol) {
    magPart(ink, 0, -0.137, -0.024, 0.054, 0.141, 0.061).rotation.x = -0.25;
    magPart(steel, 0, -0.202, -0.015, 0.069, 0.017, 0.085);
    const slide = new T.Group();
    root.add(slide);
    root.userData.slide = slide;
    const rail = (...args) => part(slide, ...args);
    rail(steel, 0, 0.02, -0.14, 0.062, 0.059, 0.28);
    rail(ink, 0, 0.051, -0.135, 0.056, 0.012, 0.265);
    rail(grip, 0, 0.018, 0.002, 0.054, 0.046, 0.013);
    rail(ink, 0, 0.048, -0.18, 0.038, 0.021, 0.046);
    for (const s of [-1, 1]) {
      for (let j = 0; j < 8; j++)
        rail(
          ink,
          s * 0.031,
          0.018,
          -0.02 - j * 0.006,
          0.003,
          0.043,
          0.0025,
        ).rotation.x = 0.17;
      rail(ink, s * 0.019, 0.064, -0.026, 0.02, 0.022, 0.024);
      rail(0xc6fff3, s * 0.016, 0.066, -0.013, 0.006, 0.006, 0.002);
    }
    rail(ink, 0, 0.064, -0.256, 0.01, 0.02, 0.014);
    rail(0xff7a2d, 0, 0.069, -0.247, 0.005, 0.009, 0.004);
    box(grip, 0, -0.027, -0.126, 0.061, 0.04, 0.23);
    box(ink, 0, -0.112, -0.038, 0.065, 0.168, 0.081).rotation.x = -0.25;
    box(steel, 0, -0.083, -0.098, 0.024, 0.016, 0.082);
    box(grip, 0, -0.067, -0.136, 0.023, 0.044, 0.012);
    pipe(ink, 0, 0.019, -0.273, 0.019, 0.041);
  } else {
    const end = wood ? -0.62 : -0.83;
    box(steel, 0, -0.006, -0.173, 0.086, 0.101, 0.35);
    box(ink, 0, 0.045, -0.167, 0.09, 0.031, 0.34);
    box(grip, 0, -0.098, -0.08, 0.069, 0.16, 0.087).rotation.x = -0.32;
    box(body, 0, 0.012, -0.42, 0.087, 0.095, wood ? 0.22 : 0.38);
    pipe(ink, 0, 0.013, end + 0.125, 0.024, 0.33);
    pipe(steel, 0, 0.013, end - 0.027, 0.034, 0.09);
    if (wood) {
      pipe(steel, 0, 0.065, -0.402, 0.026, 0.3);
      for (const z of [-0.33, -0.46, -0.516])
        box(ink, 0, 0.024, z, 0.091, 0.126, 0.02);
      for (let j = 0; j < 9; j++) {
        const t = j / 9;
        magPart(
          grip,
          0,
          -0.07 - 0.171 * t,
          -0.237 - 0.093 * t * t,
          0.066,
          0.041,
          0.113,
        ).rotation.x = 0.75 * t;
      }
      for (let j = 0; j < 8; j++)
        box(0x8a4a24, 0, -0.021, -0.34 - j * 0.02, 0.089, 0.032, 0.017);
      box(ink, 0, 0.059, -0.57, 0.018, 0.134, 0.022);
    } else {
      for (let j = 0; j < 8; j++) {
        box(ink, 0, 0.026, -0.353 - j * 0.03, 0.091, 0.014, 0.02);
        box(trim, 0, -0.002, -0.353 - j * 0.03, 0.091, 0.009, 0.017);
      }
      magPart(ink, 0, -0.138, -0.257, 0.071, 0.23, 0.127).rotation.x = 0.17;
      for (let i = 0; i < 7; i++)
        magPart(
          steel,
          0,
          -0.085 - i * 0.024,
          -0.247 - i * 0.004,
          0.074,
          0.006,
          0.121,
        );
    }
    for (let i = 0; i < 25; i++)
      box(steel, 0, 0.065, -0.015 - i * 0.018, 0.086, 0.01, 0.011);
    for (let s of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        box(trim, s * 0.044, -0.01, -0.05 - j * 0.073, 0.006, 0.011, 0.012);
      box(ink, s * 0.026, 0.087, -0.127, 0.017, 0.045, 0.065);
    }
    // Differently shaped sight housings with a genuine open center.
    box(ink, 0, 0.094, -0.129, 0.106, 0.026, 0.075);
    if (wood) {
      for (let s of [-1, 1])
        box(steel, s * 0.048, 0.145, -0.127, 0.012, 0.088, 0.047);
      box(steel, 0, 0.187, -0.127, 0.095, 0.013, 0.047);
    } else {
      for (let k = 0; k < 20; k++) {
        const a = (k * Math.PI) / 10;
        box(
          k % 2 ? ink : grip,
          0.055 * Math.cos(a),
          0.154 + 0.055 * Math.sin(a),
          -0.132,
          0.012,
          0.021,
          0.099,
        ).rotation.z = a;
      }
      box(ink, 0.064, 0.151, -0.13, 0.038, 0.044, 0.049);
      pipe(steel, 0, 0.215, -0.129, 0.024, 0.02, false);
    }
  }
  if (arms) {
    for (const s of [-1, 1]) {
      const start = root.children.length;
      const support = !pistol && s < 0;
      const z = support ? -0.425 : -0.052;
      const x = support ? -0.057 : s * 0.044;
      const y = support ? -0.068 : -0.119;
      sleeve(s * 0.147, -0.265, z + 0.177, 0.129, 0.13, 0.46, 0.65, s * 0.48);
      box(glove, x, y, z, 0.079, 0.085, 0.104, round);
      for (let k = 0; k < 4; k++)
        box(
          k % 2 ? 0x323a35 : glove,
          support ? 0.022 : x * 0.8,
          y + 0.046 - k * 0.027,
          z - 0.055,
          0.055,
          0.021,
          0.041,
          round,
        );
      box(ink, x, y - 0.046, z + 0.063, 0.134, 0.052, 0.071).rotation.x = 0.56;
      if (s < 0) hands(root, start);
    }
  }
  return batch(root);
}
function hands(root, start) {
  const support = new T.Group();
  for (const m of root.children.slice(start)) support.add(m);
  root.add(support);
  root.userData.support = support;
  for (let j = 0; j < 3; j++)
    part(
      support,
      0x343b34,
      -0.098,
      -0.109 - j * 0.012,
      -0.379,
      0.09,
      0.015,
      0.053,
      round,
    );
}
export function handleWeapon(gun, p, tilt) {
  if (gun.userData.field) return animateGun(gun, p);
  const { mag, support, bolt, slide } = gun.userData;
  const phase = 1 - p.reload / (p.reloadLength || 1);
  const reach = Math.min(1, tilt * 2),
    drop =
      Math.max(0, Math.sin(((phase - 0.18) * Math.PI) / 0.61)) *
      (phase < 0.8 ? 1 : 0);
  if (mag) {
    mag.userData.rest ??= mag.position.clone();
    mag.position.copy(mag.userData.rest);
    mag.position.y -= drop * 0.29;
    mag.position.x -= drop * 0.065;
    mag.rotation.z = drop * (p.emptyReload ? 0.5 : 0.22);
  }
  if (support) {
    support.position.set(
      -drop * 0.05,
      -drop * 0.27 - 0.06 * reach,
      reach * [0.19, 0, 0.17, 0.17][p.weapon],
    );
    support.rotation.z = reach * 0.18;
  }
  if (bolt)
    bolt.rotation.z = 0.8 * Math.max(0, 1 - Math.abs(p.cool - 0.86) * 2.3);
  if (slide && p.ammo === 0) slide.position.z = 0.037;
}
function limb(parent, c, x, y, z, r, len, deep = r) {
  return part(parent, c, x, y, z, r, len, deep, round);
}
export function soldier() {
  if (fieldKit) return operator();
  const man = new T.Group(),
    upper = new T.Group(),
    rig = new T.Group();
  man.add(upper);
  upper.add(rig);
  rig.position.set(0, 1.43, 0);
  const kit = 0x393d31,
    cloth = 0x53594c,
    armor = 0x24292a,
    boot = 0x161b1a,
    orange = 0xe85723;
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = new T.Group(),
      calf = new T.Group();
    man.add(leg);
    leg.position.set(s * 0.125, 0.86, 0);
    leg.add(calf);
    calf.position.y = -0.41;
    legs.push({ leg, calf });

    part(leg, kit, s * 0.084, -0.203, 0.005, 0.1, 0.161, 0.17);

    limb(calf, armor, 0, -0.023, -0.084, 0.094, 0.104, 0.055);
    limb(calf, boot, 0, -0.359, -0.046, 0.11, 0.105, 0.182);
    part(calf, boot, 0, -0.422, -0.051, 0.181, 0.041, 0.281);
    limb(rig, cloth, s * 0.237, -0.083, -0.092, 0.091, 0.209, 0.11).rotation.x =
      0.48;
    cylinder(
      rig,
      orange,
      s * 0.237,
      -0.104,
      -0.096,
      0.1,
      0.062,
      false,
    ).rotation.x = 0.48;
    limb(rig, kit, s * 0.183, -0.09, -0.311, 0.075, 0.088, 0.229).rotation.x =
      0.54;
    limb(rig, boot, s * 0.122, 0.046, -0.468, 0.081, 0.076, 0.112);
    limb(upper, armor, s * 0.16, 1.363, -0.132, 0.051, 0.15, 0.09);
  }
  limb(upper, cloth, 0, 1.14, 0, 0.26, 0.399, 0.21);
  part(upper, armor, 0, 1.212, 0, 0.449, 0.416, 0.403);
  part(upper, kit, 0, 1.225, 0.224, 0.4, 0.5, 0.124);
  for (let j = -1; j <= 1; j++) {
    part(upper, cloth, j * 0.141, 1.121, -0.21, 0.131, 0.218, 0.092);
    part(upper, kit, j * 0.141, 1.19, -0.263, 0.134, 0.058, 0.023);
  }
  for (let i = 0; i < 3; i++)
    part(upper, 0x43483f, 0, 1.3 + i * 0.032, -0.205, 0.354, 0.015, 0.019);
  limb(upper, boot, 0, 1.61, -0.047, 0.157, 0.201, 0.164);
  limb(upper, 0x9a7256, 0, 1.648, -0.189, 0.114, 0.038, 0.022);
  part(upper, 0x141e22, 0, 1.651, -0.206, 0.193, 0.035, 0.022);
  limb(upper, kit, 0, 1.756, -0.03, 0.191, 0.142, 0.191);
  part(upper, armor, 0, 1.714, -0.058, 0.35, 0.045, 0.377);
  for (let s of [-1, 1])
    limb(upper, armor, 0.154 * s, 1.64, -0.018, 0.052, 0.085, 0.065);
  part(upper, kit, 0, 1.755, -0.234, 0.127, 0.065, 0.054);
  const guns = [0, 1, 2, 3].map((slot) => {
    const weapon = firearm(slot, false);
    weapon.scale.setScalar(0.8);
    weapon.position.set(0.058, 0.06, -0.258);
    rig.add(weapon);
    return weapon;
  });
  const flame = limb(rig, 0xffffff, 0.066, 0.12, -0.8, 0.055, 0.055, 0.055);
  flame.material = new T.MeshBasicMaterial({ color: 0xffdb86 });
  const bag = part(upper, 0xbb7932, 0, 1.15, 0.36, 0.5, 0.47, 0.21);
  // Helmet hardware, sealed goggles, vest loops, webbing and pads.
  for (const s of [-1, 1]) {
    part(upper, 0x54727b, s * 0.057, 1.652, -0.214, 0.101, 0.049, 0.025, round);
    part(upper, 0xcad6ca, s * 0.057, 1.669, -0.235, 0.069, 0.005, 0.006);
    part(upper, kit, s * 0.139, 1.222, -0.241, 0.043, 0.37, 0.027);
    part(upper, boot, s * 0.172, 1.674, 0.031, 0.06, 0.155, 0.107);
    for (let j = 0; j < 4; j++)
      part(
        upper,
        armor,
        s * 0.181,
        1.01 + j * 0.051,
        -0.221,
        0.057,
        0.025,
        0.046,
      );
  }
  for (let j = -3; j <= 3; j++)
    part(upper, 0x43483f, j * 0.021, 1.56, -0.198, 0.012, 0.042, 0.031);
  batch(upper, [bag]);
  batch(rig, [flame]);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.48, 22),
    new T.MeshBasicMaterial({
      color: 0x071216,
      transparent: true,
      opacity: 0.33,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.06;
  man.add(shadow);
  const skin = trousers(man, legs, materials.get(cloth));
  man.traverse((o) => {
    if (o.isMesh && o !== shadow) o.castShadow = true;
  });
  man.userData = { upper, legs, flame, bag, rig, guns, shadow, skin };
  return man;
}
export function pose(actor, p, t, hasBag, fall = 0) {
  if (actor.userData.field) return animateOperator(actor, p, t, hasBag, fall);
  const { upper, legs, flame, bag, rig, guns } = actor.userData;
  const state = actor.userData;
  const dt = Math.max(0, t - (state.time ?? t));
  state.time = t;
  const smooth = dt > 0.3 || !dt ? 1 : 1 - Math.exp(-dt * 14);
  state.stride =
    (state.stride || 0) +
    (Math.min(1, p.speed / 3) - (state.stride || 0)) * smooth;
  state.crouch =
    (state.crouch || 0) + (Number(p.low) - (state.crouch || 0)) * smooth;
  state.shadow.visible = fall < 0.1;
  const stride = state.stride,
    walk = p.walk,
    low = state.crouch;
  const hit = Math.min(1, Math.max(0, 1 - (t - p.hitAt) / 0.24));
  actor.position.set(p.x, floorY(p.x, p.z) + 0.22 * fall, p.z);
  actor.rotation.set(-0.18 * fall, -p.yaw, fall * 1.46, "YXZ");
  upper.position.y =
    -0.59 * low + Math.cos(walk * 2) * 0.021 * stride + Math.sin(t * 3) * 0.006;
  upper.rotation.set(
    -0.038 * stride + 0.112 * hit,
    0.062 * Math.sin(walk) * stride,
    -p.lean * 0.048 + 0.22 * hit + 0.24 * fall,
  );
  legs.forEach(({ leg, calf }, j) => {
    const phase = walk + j * Math.PI;
    const knee =
      0.09 +
      Math.max(0, Math.cos(phase)) * 0.86 * stride +
      low * 1.71 +
      0.45 * fall;
    leg.position.y = 0.855 - low * 0.39;
    leg.rotation.z =
      (j ? 1 : -1) * (0.08 + low * 0.28 + fall * 0.27) +
      Math.cos(phase) * p.lean * 0.32;
    leg.rotation.x =
      knee * 0.5 + Math.sin(phase) * stride * (low ? 0.29 : 0.53);
    calf.rotation.x = -knee;
    const lift = 0.05 * Math.max(0, Math.cos(phase)) * stride;
    leg.position.y =
      0.84 - 0.32 * low + lift - 0.07 * Math.abs(Math.sin(phase)) * stride;
    calf.rotation.z = fall * (j ? -0.47 : 0.28);
  });
  state.skin();
  bag.visible = hasBag;
  rig.position.y = 1.43 - (p.using ? 0.24 : 0) - Math.min(0.2, fall * 0.3);
  rig.rotation.x =
    p.pitch +
    p.kick * 2 -
    (p.reload ? 0.64 : p.draw ? 0.53 : p.scope ? 0.005 : 0.19) -
    stride * 0.085 -
    0.53 * fall;
  rig.rotation.z = (p.reload ? 0.65 : 0) + Math.cos(walk) * stride * 0.074;
  guns.forEach((g, i) => (g.visible = i === p.weapon));
  flame.visible = p.hp > 0 && p.kick > 0.017;
  flame.position.z = [-0.99, -0.515, -1.43, -0.795][p.weapon];
  flame.scale.setScalar(0.088);
}
