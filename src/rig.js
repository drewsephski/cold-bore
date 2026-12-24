import * as T from "three";
// Continuous, skinned trouser legs. Two joint weights around each knee keep
// the fabric continuous while the rigid armor and boots follow their joints.
export function trousers(root, legs, mat) {
  const xyz = [],
    norm = [],
    uv = [],
    bones = [],
    skin = [],
    faces = [],
    joints = [];
  for (const [side, { leg, calf }] of legs.entries()) {
    const hip = new T.Bone(),
      knee = new T.Bone();
    hip.position.copy(leg.position);
    knee.position.copy(calf.position);
    root.add(hip);
    hip.add(knee);
    joints.push(hip, knee);
    const radii = [
      0.126, 0.133, 0.13, 0.123, 0.122, 0.112, 0.108, 0.096, 0.092, 0.101,
      0.099, 0.094, 0.087, 0.085, 0.081,
    ];
    for (let i = 0; i < radii.length; i++)
      for (let j = 0; j <= 16; j++) {
        const a = (j * Math.PI) / 8,
          drop = i * 0.053;
        const r = radii[i] + 0.004 * Math.cos(i * 2 + j * 0.78);
        const k = xyz.length / 3;
        xyz.push(
          hip.position.x + r * Math.cos(a),
          hip.position.y - drop,
          r * 1.12 * Math.sin(a),
        );
        norm.push(Math.cos(a), 0.03, Math.sin(a));
        uv.push(j / 16, drop * 1.5);
        const f = T.MathUtils.clamp((drop - 0.29) / 0.24, 0, 1);
        bones.push(side * 2, side * 2 + 1, 0, 0);
        skin.push(1 - f, f, 0, 0);
        if (j && i) faces.push(k - 18, k - 17, k, k - 18, k, k - 1);
      }
  }
  const geom = new T.BufferGeometry();
  for (const [name, values, n] of [
    ["position", xyz, 3],
    ["normal", norm, 3],
    ["uv", uv, 2],
    ["skinWeight", skin, 4],
  ])
    geom.setAttribute(name, new T.Float32BufferAttribute(values, n));
  geom.setAttribute("skinIndex", new T.Uint16BufferAttribute(bones, 4));
  geom.setIndex(faces);
  const body = new T.SkinnedMesh(geom, mat);
  body.frustumCulled = false;
  root.add(body);
  root.updateMatrixWorld(true);
  body.bind(new T.Skeleton(joints));
  return () =>
    legs.forEach(({ leg, calf }, i) => {
      joints[i * 2].position.copy(leg.position);
      joints[i * 2].quaternion.copy(leg.quaternion);
      joints[i * 2 + 1].quaternion.copy(calf.quaternion);
    });
}
