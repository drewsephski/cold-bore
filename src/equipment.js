import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Bake rigid fittings per socket once, to avoid one draw for every strap or stitch.
let head, carrier;
function fittings(build, fabric) {
  const parts = [];
  const piece = (
    c,
    x,
    y,
    z,
    w,
    h,
    d,
    ax = 0,
    ay = 0,
    az = 0,
    round = false,
  ) => {
    let g = round
      ? new T.SphereGeometry(0.5, 22, 12).toNonIndexed()
      : new RoundedBoxGeometry(1, 1, 1, 1, 0.136);
    g.scale(w, h, d).rotateX(ax).rotateY(ay).rotateZ(az).translate(x, y, z);
    const { uv, position } = g.attributes;
    const tone = new T.Color(c),
      color = [];
    for (let i = 0; i < position.count; i++) {
      const a = position.getX(i),
        b = position.getY(i),
        v = position.getZ(i);
      uv.setXY(i, (a + 0.45 * v) * 5, (b - 0.66 * v) * 5);
      color.push(tone.r, tone.g, tone.b);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(color, 3));
    parts.push(g);
  };
  build(piece);
  const geo = mergeGeometries(parts);
  geo.rotateX(Math.PI / 2);
  const obj = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      vertexColors: true,
      bumpMap: fabric,
      bumpScale: 0.00084,
      roughness: 0.82,
    }),
  );
  obj.castShadow = true;
  return obj;
}
export function gear(bones, fabric) {
  const ink = 0x191f20,
    cloth = 0x434942,
    webbing = 0x2d3431;
  head ??= fittings((part) => {
    // Headset, helmet rail and a folded winter gaiter.
    for (const s of [-1, 1]) {
      part(
        webbing,
        s * 0.124,
        0.133,
        0.012,
        0.058,
        0.132,
        0.105,
        0,
        0,
        0,
        true,
      );
      part(ink, s * 0.143, 0.135, 0.01, 0.037, 0.094, 0.079, 0, 0, 0, true);
      part(cloth, s * 0.137, 0.21, 0.014, 0.021, 0.084, 0.032, 0.12);
    }
    part(ink, 0, 0.229, -0.148, 0.076, 0.072, 0.028, 0.14);
    part(cloth, 0, 0.232, -0.167, 0.046, 0.043, 0.019);
    for (let i = 0; i < 5; i++)
      part(
        i % 2 ? webbing : cloth,
        0,
        0.072 - i * 0.024,
        -0.034,
        0.239 + i * 0.008,
        0.106,
        0.266 - i * 0.003,
        0.08 - i * 0.05,
        0,
        0.05 * Math.sin(i * 4),
        true,
      );
  }, fabric);
  carrier ??= fittings((part) => {
    for (const s of [-1, 1]) {
      part(
        webbing,
        s * 0.142,
        0.337,
        -0.118,
        0.069,
        0.245,
        0.089,
        0.31,
        0,
        s * 0.125,
      );
      part(ink, s * 0.14, 0.324, -0.179, 0.069, 0.05, 0.025, 0.31);
      part(cloth, s * 0.14, 0.327, -0.194, 0.037, 0.026, 0.008, 0.31);
    }
    for (let j = -2; j <= 2; j++) {
      const x = j * 0.073,
        z = -0.215 + 0.013 * j * j;
      part(webbing, x, 0.133, z, 0.073, 0.165, 0.074, -0.035, -j * 0.18);
      part(cloth, x, 0.181, z - 0.028, 0.071, 0.062, 0.028, -0.09, -j * 0.18);
      part(ink, x, 0.156, z - 0.044, 0.022, 0.021, 0.009);
    }
    for (let i = 0; i < 3; i++)
      part(cloth, 0, 0.24 + i * 0.028, -0.212, 0.232, 0.014, 0.012);
    part(ink, 0.181, 0.29, -0.143, 0.067, 0.147, 0.062, 0, -0.4, -0.1);
    part(ink, 0.202, 0.435, -0.147, 0.009, 0.205, 0.009, 0, 0, -0.1);
  }, fabric);
  bones.Head.add(head.clone());
  bones.Spine.add(carrier.clone());
}
