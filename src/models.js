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
    materials.set(color, mat);
  }
  const m = new T.Mesh(geometry, mat);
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
  box(black, 0, -0.11, -0.35, 0.074, 0.16, 0.12);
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
  return rifle;
}
export function soldier() {
  const man = new T.Group(),
    upper = new T.Group();
  man.add(upper);
  const kit = 0x333a32,
    cloth = 0x414940,
    armor = 0x22292a,
    boot = 0x131818,
    orange = 0xff5714;
  const legs = [];
  for (const s of [-1, 1]) {
    const leg = new T.Group();
    man.add(leg);
    leg.position.set(s * 0.132, 0.84, 0);
    legs.push(leg);
    part(leg, cloth, 0, -0.2, 0, 0.21, 0.41, 0.24);
    part(leg, kit, 0, -0.56, 0.018, 0.178, 0.36, 0.21);
    part(leg, armor, 0, -0.413, -0.08, 0.17, 0.19, 0.11);
    part(leg, boot, 0, -0.76, -0.05, 0.2, 0.16, 0.335);
    part(upper, cloth, s * 0.245, 1.35, -0.08, 0.157, 0.35, 0.21).rotation.x =
      0.42;
    part(upper, orange, s * 0.245, 1.36, -0.09, 0.163, 0.065, 0.22).rotation.x =
      0.42;
    part(upper, kit, s * 0.195, 1.335, -0.292, 0.131, 0.14, 0.395).rotation.x =
      0.53;
    part(upper, boot, s * 0.135, 1.47, -0.434, 0.136, 0.152, 0.15, round);
  }
  part(upper, cloth, 0, 1.15, 0, 0.49, 0.68, 0.34);
  part(upper, armor, 0, 1.22, 0, 0.515, 0.48, 0.43);
  part(upper, kit, 0, 1.24, 0.25, 0.42, 0.57, 0.17);
  for (let j = -1; j <= 1; j++)
    part(upper, cloth, j * 0.147, 1.117, -0.222, 0.137, 0.236, 0.089);
  part(upper, boot, 0, 1.61, -0.047, 0.157, 0.201, 0.164, round);
  part(upper, 0x92765e, 0, 1.645, -0.189, 0.202, 0.052, 0.039);
  part(upper, kit, 0, 1.756, -0.03, 0.191, 0.142, 0.191, round);
  part(upper, armor, 0, 1.714, -0.058, 0.35, 0.045, 0.377);
  part(upper, kit, 0, 1.755, -0.234, 0.127, 0.065, 0.054);
  const weapon = gun(false);
  weapon.scale.setScalar(0.82);
  weapon.position.set(0.067, 1.49, -0.25);
  upper.add(weapon);
  const flame = part(
    upper,
    0xffffff,
    0.066,
    1.626,
    -0.8,
    0.055,
    0.055,
    0.055,
    round,
  );
  flame.material = new T.MeshBasicMaterial({ color: 0xffdb86 });
  const bag = part(upper, 0xb97928, 0, 1.15, 0.36, 0.5, 0.47, 0.21);
  man.userData = { upper, legs, flame, bag };
  return man;
}
