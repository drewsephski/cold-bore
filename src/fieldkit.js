import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { fit, sierra } from "./sierra.js";
import { engraving } from "./handling.js";
import { gear } from "./equipment.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { floorY } from "./maps.js";
import { weapons } from "./arsenal.js";
const vec = (...a) => new T.Vector3(...a),
  PI = Math.PI,
  clip = (x) => Math.max(0, Math.min(1, x));
const smooth = (t) => ((t = clip(t)), t * t * (3 - 2 * t));
export let fieldKit;
export const tiles = [];
export async function preload() {
  const loader = new T.TextureLoader();
  const textures = [
    "snow_01_diff.webp",
    "tile1.webp",
    "tile2.webp",
    "tile3.webp",
    "snow_01_nor_gl.webp",
    "snow_01_rough.webp",
    "snow_02_diff.webp",
    "concrete_wall_007_diff.webp",
    "concrete_wall_007_nor_gl.webp",
    "concrete_wall_007_rough.webp",
  ];
  const model = sierra().catch((e) => {
    console.warn("Operator fallback", e);
    return null;
  });
  const maps = textures.map(async (url, i) => {
    const m = await loader.loadAsync(url);
    m.colorSpace = [4, 5, 8, 9].includes(i) ? T.NoColorSpace : T.SRGBColorSpace;
    m.wrapS = m.wrapT = T.MirroredRepeatWrapping;
    m.anisotropy = 4;
    tiles[i] = m;
  });
  const file = await fetch("kit06.glb.gz", {
    signal: AbortSignal.timeout(12000),
  });
  if (!file.ok) throw Error("Missing kit");
  let data = await file.arrayBuffer();
  if (new Uint8Array(data)[0] === 31)
    data = await new Response(
      new Blob([data]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(data, "");
  await Promise.all(maps);
  const mats = new Map();
  scene.traverse((o) => {
    if (!o.isMesh) return;
    const key = o.material.name;
    const steel = key === "steel",
      camo = key === "camo",
      glass = key === "glass";
    if (!mats.has(key)) {
      const m = new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: steel ? 0.36 : glass ? 0.095 : 0.81,
        metalness: steel ? 0.6 : glass ? 0.38 : 0.015,
      });
      if (!glass) {
        const g = o.geometry;
        m.map = camo ? tiles[3] : null;
        m.color.setScalar(camo ? 1.27 : steel ? 1.28 : 1);
        m.bumpMap = tiles[steel ? 2 : 3];
        m.bumpScale = steel ? 0.00032 : 0.00062;
        if (steel) {
          m.roughnessMap = tiles[2];
          m.roughness = 0.87;
          m.bumpScale = 0.0013;
        }
      } else {
        m.emissive.setHex(0x0f232d);
        m.envMapIntensity = 1.7;
      }
      m.name = key;
      mats.set(key, m);
    }
    const geo = o.geometry,
      p = geo.attributes.position;
    const uvs = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        scale = steel ? 3.8 : 1.62;
      uvs.push((x * 0.85 + z) * scale, (y + z * 0.32 - x * 0.27) * scale);
    }
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    o.material = mats.get(key);
    o.frustumCulled = !o.isSkinnedMesh;
  });
  const recruit = await model;
  if (recruit) {
    fit(recruit, scene.getObjectByName("RangerRig"));
    document.body.dataset.operator = "sierra";
  }
  fieldKit = scene;
  return scene;
}
const part = (name) => clone(fieldKit.getObjectByName(name));
const axes = [vec(1, 0, 0), vec(0, 1, 0)];
function hand(side) {
  const glove = part("GloveRig"),
    sleeve = part("Sleeve");
  glove.scale.set(side, 0.96, 1);
  const fingers = Array.from({ length: 4 }, (_, j) =>
    glove.getObjectByName("Digit" + j),
  );
  sleeve.traverse((o) => {
    if (o.material?.name === "camo") {
      o.material = o.material.clone();
      o.userData.sleeve = true;
    }
  });
  return {
    glove,
    sleeve,
    fingers,
    side,
    thumb: glove.getObjectByName("Thumb"),
  };
}
export function loadGun(slot, arms) {
  const gun = new T.Group(),
    body = part(["Carbine", "Nine", "Scout", "Compact"][slot]);
  gun.add(body);
  const mag = part(["CarbineFeed", "NineFeed", "Box", "CompactFeed"][slot]);
  gun.add(mag);
  const bolt = slot === 2 ? part("Lock") : null,
    slide = slot === 1 ? part("Slide") : null;
  if (bolt) gun.add(bolt);
  if (slide) gun.add(slide);
  if (arms) engraving(slide || body, slot);
  const hands = arms ? [hand(-1), hand(1)] : [];
  for (const h of hands) gun.add(h.glove, h.sleeve);
  gun.userData = { field: true, slot, mag, bolt, slide, hands };
  if (slot === 2) {
    // A shallow curved layer catches the sky above the objective coating.
    const coat = new T.Mesh(
      new T.CircleGeometry(0.0627, 52),
      new T.ShaderMaterial({
        uniforms: { shift: { value: 0 } },
        vertexShader:
          "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
        fragmentShader: `varying vec2 v;uniform float shift;
    void main(){
      vec2 p=2.*v-1.;float r=length(p);
      float h=p.y+p.x*.35+r*r*.25+shift;
      vec3 c=mix(vec3(.002,.008,.013),vec3(.033,.095,.139),smoothstep(-.44,.74,h));
      c+=vec3(.09,.19,.21)*pow(max(0.,1.-abs(h-.33)),7.);
      c+=vec3(.18,.22,.25)*pow(max(0.,1.-r),4.);
      c+=vec3(.74,.43,.21)*pow(max(0.,1.-distance(p,vec2(-.26,.44+shift))),9.);
      c+=vec3(.11,.23,.31)*smoothstep(.67,.97,r);
      c*=1.-.85*smoothstep(.92,1.,r);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
      }),
    );
    coat.position.set(0, 0.16, -0.006);
    body.add(coat);
    if (!arms) {
      const front = coat.clone();
      front.rotation.y = PI;
      front.scale.setScalar(1.19);
      front.position.z = -0.635;
      body.add(front);
    }
    gun.userData.coat = coat;
  }
  animateGun(gun, { ammo: 5, cool: 0, kick: 0 });
  return gun;
}
// Action phases use simulation time. Aborting a reload or swapping weapons resets the pose.
export function actionPose(slot, p) {
  const t = p.reload
    ? 1 - p.reload / (p.reloadLength || weapons[slot].reload)
    : 0;
  const phase = p.cool ? weapons[slot].interval - p.cool : 0;
  const take = smooth(t / 0.19) - smooth((t - 0.71) / 0.2);
  const drop = smooth((t - 0.18) / 0.2) - smooth((t - 0.47) / 0.23);
  const rack = p.emptyReload
    ? smooth((t - 0.72) / 0.09) - smooth((t - 0.82) / 0.14)
    : 0;
  const lift =
    slot === 2
      ? smooth((phase - 0.26) / 0.2) - smooth((phase - 1.03) / 0.25)
      : 0;
  const pull =
    slot === 2
      ? smooth((phase - 0.46) / 0.23) - smooth((phase - 0.78) / 0.25)
      : 0;
  return { take, drop, rack, lift, pull };
}
export function animateGun(gun, p) {
  const { mag, bolt, slide, hands, slot } = gun.userData;
  if (gun.userData.coat)
    gun.userData.coat.material.uniforms.shift.value =
      Math.sin(gun.rotation.y) * 0.28 + p.kick * 1.4;
  const { take, drop, rack, lift, pull } = actionPose(slot, p);
  const pistol = slot === 1,
    sniper = slot === 2;
  const progress = p.reload
    ? 1 - p.reload / (p.reloadLength || weapons[slot].reload)
    : 0;
  const seat =
    smooth((progress - 0.61) / 0.07) - smooth((progress - 0.68) / 0.07);
  const release =
    smooth((progress - 0.26) / 0.11) - smooth((progress - 0.44) / 0.1);
  const dz = [-0.258, -0.045, -0.309, -0.25][slot];
  mag.position.set(
    -drop * (pistol ? 0.063 : 0.099) - release * 0.082,
    (sniper ? -0.109 : 0) -
      drop * (pistol ? 0.234 : 0.314) -
      release * 0.146 +
      seat * 0.009,
    (sniper ? dz : 0) + drop * (slot === 3 ? -0.093 : 0.054),
  );
  mag.rotation.set(
    drop * (slot === 3 ? 0.62 : -0.14),
    0,
    drop * (p.emptyReload ? 0.67 : 0.21),
  );
  if (bolt) {
    bolt.position.set(0, 0.038, -0.204 + 0.134 * (pull + rack));
    bolt.rotation.z = (lift + rack) * 0.99;
  }
  if (slide)
    slide.position.z =
      p.ammo === 0
        ? 0.04 * (1 - smooth((progress - 0.81) / 0.06))
        : 0.042 *
            Math.sin(
              Math.PI * clip((weapons[slot].interval - p.cool) / 0.086),
            ) || 0;
  for (const { glove, sleeve, fingers, thumb, side: s } of hands) {
    const left = s < 0;
    const hold = left && !pistol;
    const wrist = glove.position.set(
      s * (hold ? 0.084 : 0.069),
      hold ? -0.095 : -0.128,
      hold ? (sniper ? -0.456 : -0.345) : 0.017,
    );
    if (left) {
      wrist.lerp(
        vec(
          -0.079 + mag.position.x,
          -0.137 + mag.position.y * 0.86,
          dz + 0.07 + drop * 0.035,
        ),
        take,
      );
      if (!sniper) wrist.lerp(vec(-0.082, 0.06, -0.1), rack);
    } else if (bolt)
      wrist.lerp(
        vec(0.162, 0.058 + 0.068 * (lift + rack), bolt.position.z + 0.088),
        lift + rack,
      );
    const flex = left ? take + release * 0.23 : lift + rack;
    thumb.rotation.x = 0.32 * flex;
    thumb.rotation.z = -0.17 * flex;
    glove.rotation.set(
      hold ? -0.3 - 0.24 * take : -0.24 - 0.42 * lift,
      s * (hold ? 0.33 : 0.42),
      -s * (1.28 - 0.31 * take + 0.26 * lift),
    );
    fingers.forEach(
      (f, i) =>
        (f.rotation.x =
          -0.82 +
          (0.39 + i * 0.035) * flex +
          (!left && i === 0 ? 0.46 - clip((p.kick || 0) * 36) * 0.41 : 0)),
    );
    sleeve.position.copy(wrist);
    const endpoint = vec(s * (left ? 0.438 : 0.292), -0.425, 0.238);
    sleeve.scale.y = endpoint.distanceTo(wrist) / 0.62;
    sleeve.quaternion.setFromUnitVectors(
      axes[1],
      endpoint.sub(wrist).normalize(),
    );
  }
}
export function operator() {
  const actor = new T.Group(),
    skin = part("RangerRig"),
    rig = new T.Group(),
    bones = {};
  skin.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isMesh) {
      o.castShadow = true;
      if (o.material.name === "camo") o.material = o.material.clone();
    }
  });
  if (!skin.getObjectByName("Ranger")) gear(bones, tiles[3]);
  const guns = [0, 1, 2, 3].map((j) => loadGun(j, false));
  const flame = new T.Mesh(
    new T.OctahedronGeometry(0.08),
    new T.MeshBasicMaterial({ color: 0xffd485 }),
  );
  const bag = new T.Mesh(
    new T.BoxGeometry(0.39, 0.344, 0.21),
    new T.MeshStandardMaterial({ color: 0xa47740 }),
  );
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.38, 18),
    new T.MeshBasicMaterial({
      color: 0x101826,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -PI / 2;
  shadow.position.y = 0.025;
  shadow.scale.y = 0.69;
  rig.add(...guns, flame);
  rig.scale.setScalar(0.68);
  actor.add(skin, shadow, rig, bag);
  actor.userData = { field: true, bones, rig, guns, bag, shadow, flame };
  return actor;
}
// Bone local coordinates are Blender Z-up. The glTF root already includes the axis conversion.
const rotate = (bone, x = 0, y = 0, z = 0) =>
  bone.rotation.set(x, -z, y, "XZY");
const down = vec(0, -1, 0);
function toBone(b, q) {
  b.quaternion.set(q.x, -q.z, q.y, q.w);
}
function reach(b, side, target) {
  const a = side === "L" ? -1 : 1,
    dir = target.clone().sub(vec(a * 0.223, 0.394, 0)),
    len = Math.max(0.083, Math.min(0.604, dir.length()));
  dir.normalize();
  const along = (len * len + 0.313 ** 2 - 0.292 ** 2) / (2 * len);
  const bend = vec(a * 0.65, -1, 0.32);
  bend.addScaledVector(dir, -bend.dot(dir)).normalize();
  const arm = dir
    .clone()
    .multiplyScalar(along)
    .addScaledVector(bend, Math.sqrt(Math.max(0, 0.313 ** 2 - along ** 2)));
  const fore = dir.multiplyScalar(len).sub(arm);
  const qa = new T.Quaternion().setFromUnitVectors(down, arm.normalize());
  const qb = new T.Quaternion().setFromUnitVectors(down, fore.normalize());
  toBone(b["Shoulder" + side], qa);
  toBone(b["Elbow" + side], qa.invert().multiply(qb));
  rotate(b["Hand" + side], 0.23);
}
export function animateOperator(actor, p, t, hasBag, fall) {
  const u = actor.userData,
    { bones: b, rig, bag, flame, shadow } = u;
  if (u.player !== p.id || u.map !== p.map) {
    u.player = p.id;
    u.map = p.map;
    const colors =
      p.map === 3
        ? [0xe0e9ea, 0xadbdbb, 0xd5cbbc, 0xbac8d7]
        : [0xaaa996, 0x8b8e85, 0x959fa2, 0x888169];
    actor.children[0].traverse((o) => {
      if (o.isMesh && o.material.name === "camo")
        o.material.color.setHex(colors[p.id ?? 0]);
    });
  }
  const dt = t - u.time;
  u.time = t;
  const alpha = dt > 0 && dt < 0.4 ? 1 - Math.exp(-14 * dt) : 1;
  const blend = (k, v) => (u[k] = T.MathUtils.lerp(u[k] ?? v, v, alpha));
  const low = blend("low", +!!p.low),
    stride = blend("stride", clip(p.speed / 2.5)),
    walk = p.walk || 0;
  const dx = p.x - (u.x ?? p.x),
    dz = p.z - (u.z ?? p.z),
    len = Math.hypot(dx, dz);
  const sx = blend(
    "sx",
    len > 0.0001
      ? (dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw)) / len
      : (u.sx ?? 0),
  );
  const sz = blend(
    "sz",
    len > 0.0001
      ? (dx * Math.sin(p.yaw) - dz * Math.cos(p.yaw)) / len
      : (u.sz ?? 1),
  );
  const turn = blend("turn", Math.sin(p.yaw - (u.yaw ?? p.yaw)));
  u.x = p.x;
  u.z = p.z;
  u.yaw = p.yaw;
  const hit = clip(1 - (t - p.hitAt) / 0.25),
    sprint = clip((p.speed - 3) / 3);
  const floor = floorY(p.x, p.z, p.map);
  actor.position.set(p.x, floor + 0.13 * fall, p.z);
  actor.rotation.set(
    -fall * 0.14,
    -p.yaw,
    (p.id % 2 ? 1 : -1) * fall * 1.51,
    "YXZ",
  );
  shadow.visible = fall < 0.15;
  b.Hips.position.y =
    0.91 -
    low * 0.56 -
    stride * 0.036 +
    Math.sin(t * 2.7) * 0.004 +
    Math.cos(walk * 2) * stride * 0.019;
  b.Hips.position.z = low * 0.12;
  const lean = -(p.lean || 0) * 0.048 + hit * 0.17;
  const pitch =
    -0.095 - 0.14 * sprint + 0.12 * p.pitch + hit * 0.18 - 0.21 * low;
  rotate(b.Spine, pitch, turn * 0.5, lean);
  rotate(b.Head, p.pitch * 0.67 - pitch * 0.66, turn * 0.4);
  for (const side of ["L", "R"]) {
    const s = side === "L" ? -1 : 1,
      phase = walk + (s > 0 ? PI : 0),
      v = Math.sin(phase) * stride;
    const footSide = s * 0.15 + v * sx * 0.26,
      forward = v * sz * 0.29;
    const fx = p.x + footSide * Math.cos(p.yaw) + forward * Math.sin(p.yaw),
      fz = p.z + footSide * Math.sin(p.yaw) - forward * Math.cos(p.yaw);
    const rise = T.MathUtils.clamp(
      floorY(fx, fz, p.map) - floor,
      -0.105,
      0.105,
    );
    const knee =
      0.09 +
      Math.max(0, rise) * 4.2 +
      low * 2.29 +
      Math.max(0, Math.cos(phase)) * stride * (0.91 - 0.6 * low) +
      fall * (s > 0 ? 0.52 : 1.05);
    const angle = knee * 0.5 + v * sz * (0.52 - 0.21 * low);
    rotate(
      b["Hip" + side],
      angle,
      turn * 0.66,
      s * (0.091 + low * 0.22) + v * sx * 0.47,
    );
    rotate(b["Knee" + side], -knee);
    const slope =
      (floorY(fx + 0.12 * Math.sin(p.yaw), fz - 0.12 * Math.cos(p.yaw), p.map) -
        floorY(
          fx - 0.12 * Math.sin(p.yaw),
          fz + 0.12 * Math.cos(p.yaw),
          p.map,
        )) /
      0.24;
    rotate(
      b["Foot" + side],
      knee - angle + Math.atan(slope),
      0,
      -v * sx * 0.29,
    );
  }
  const slot = p.weapon,
    weapon = u.guns[slot];
  for (const g of u.guns) g.visible = g === weapon;
  animateGun(weapon, p);
  const reload = p.reload
    ? Math.sin((PI * p.reload) / (p.reloadLength || weapons[slot].reload))
    : 0;
  rig.position.set(
    0.065,
    b.Hips.position.y +
      (p.scope ? 0.579 : 0.486) -
      0.14 * sprint -
      0.19 * reload -
      0.12 * low,
    -0.261 + 0.074 * reload,
  );
  rig.rotation.set(
    p.pitch +
      p.kick * 2 -
      (p.scope ? 0.006 : 0.16) -
      reload * 0.53 -
      sprint * 0.52,
    0,
    lean + reload * 0.58,
  );
  const inverse = new T.Quaternion()
    .setFromEuler(new T.Euler(pitch, turn * 0.5, lean))
    .invert();
  for (const side of ["L", "R"]) {
    const left = side === "L",
      z = left ? [-0.451, -0.09, -0.564, -0.41][slot] : -0.118;
    const point = vec(left ? -0.034 : 0.013, left ? -0.089 : -0.136, z);
    if (left)
      point.lerp(
        vec(
          0,
          -0.19 + weapon.userData.mag.position.y,
          slot === 1 ? -0.025 : -0.25,
        ),
        actionPose(slot, p).take,
      );
    else if (slot === 2)
      point.lerp(
        vec(0.12, 0.09, weapon.userData.bolt.position.z),
        actionPose(slot, p).lift + actionPose(slot, p).rack,
      );
    point
      .multiplyScalar(0.68)
      .applyQuaternion(rig.quaternion)
      .add(rig.position)
      .sub(vec(0, b.Hips.position.y + 0.11, b.Hips.position.z))
      .applyQuaternion(inverse);
    reach(b, side, point);
  }
  bag.visible = !!hasBag;
  bag.position.set(
    0.026 * Math.sin(walk) * stride,
    b.Hips.position.y + 0.36 + Math.cos(walk * 2) * 0.016 * stride,
    0.287,
  );
  bag.rotation.set(pitch, turn * 0.36, lean);
  flame.position.z = [-0.89, -0.3, -1.445, -0.662][slot];
  flame.visible = p.hp > 0 && p.kick > 0.015;
}
