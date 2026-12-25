import * as T from "three";
import { altitude, resort } from "./resort.js";
import { tiles } from "./fieldkit.js";

export function snowMaterial() {
  const maps = [0, 4, 5].map((i) => {
    const t = tiles[i]?.clone();
    if (!t) return null;
    t.repeat.set(65, 65);
    t.needsUpdate = true;
    return t;
  });
  const mat = new T.MeshStandardMaterial({
    color: 0xe6edf3,
    vertexColors: true,
    map: maps[0],
    normalMap: maps[1],
    normalScale: new T.Vector2(0.49, 0.49),
    roughness: 0.94,
    roughnessMap: maps[2],
  });
  if (maps[0] && tiles[6])
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.windPack = { value: tiles[6] };
      shader.fragmentShader =
        "uniform sampler2D windPack;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
   vec2 uvS=vMapUv;
   vec3 snowA=texture2D(map,uvS).rgb;
   vec3 snowB=texture2D(windPack,mat2(.36,.48,-.48,.36)*uvS).rgb;
   float patchWeight=smoothstep(-.6,1.1,sin(uvS.x*1.5+sin(uvS.y*.8))+cos(uvS.y*2.+uvS.x));
   diffuseColor.rgb*=mix(snowA,snowB,patchWeight*.85)*1.16;`,
        );
    };
  return mat;
}
const casters = resort.filter((o) => o.base === 0 && o.kind !== "fir");
export function occlusion(x, z) {
  let nearest = 4;
  for (const b of casters) {
    const d = Math.max(
      Math.abs(x - b.x) - b.w / 2,
      Math.abs(z - b.z) - b.d / 2,
    );
    if (d < nearest) nearest = d;
  }
  return 0.58 + 0.42 * T.MathUtils.smoothstep(nearest, -0.6, 3.2);
}

// A bounded ring of instanced boot marks. The same distance phase drives knee flexion.
export function trail(scene) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const c = canvas.getContext("2d");
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.ellipse(32, 46, 26, 42, 0, 0, Math.PI * 2);
  c.fill();
  c.fillRect(12, 86, 40, 32);
  c.globalCompositeOperation = "destination-out";
  c.lineWidth = 5;
  for (let j = 21; j < 117; j += 14) {
    c.beginPath();
    c.moveTo(4, j);
    c.lineTo(32, j + 7);
    c.lineTo(60, j);
    c.stroke();
  }
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(0.16, 0.34),
    new T.MeshBasicMaterial({
      color: 0x334255,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      map: new T.CanvasTexture(canvas),
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
    104,
  );
  mesh.frustumCulled = false;
  mesh.count = 0;
  scene.add(mesh);
  let cursor = 0,
    prev = [],
    last = -1,
    round = -1;
  const o = new T.Object3D();
  return (g) => {
    if (g.time < last || g.round !== round || g.time - last > 3) {
      mesh.count = cursor = 0;
      prev = [];
    }
    last = g.time;
    round = g.round;
    for (const p of g.players) {
      const step = Math.floor(p.walk / Math.PI);
      const before = prev[p.id];
      prev[p.id] = step;
      if (!p.hp || p.speed < 0.25 || before == null || step <= before) continue;
      const side = step % 2 ? 0.12 : -0.12,
        x = p.x + side * Math.cos(p.yaw),
        z = p.z + side * Math.sin(p.yaw);
      if (
        (Math.abs(x) < 11 && Math.abs(z) < 2) ||
        (Math.abs(x - 7 - 2 * Math.sin(z * 0.21)) < 3 && Math.abs(z) < 33)
      )
        continue;
      const y = altitude(x, z);
      o.position.set(x, y + 0.023, z);
      const n = new T.Vector3(
        altitude(x - 0.5, z) - altitude(x + 0.5, z),
        1,
        altitude(x, z - 0.5) - altitude(x, z + 0.5),
      ).normalize();
      o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), n);
      o.rotateY(-p.yaw);
      o.rotateX(-Math.PI / 2);
      o.updateMatrix();
      mesh.setMatrixAt(cursor, o.matrix);
      mesh.count = Math.min(104, mesh.count + 1);
      mesh.instanceMatrix.needsUpdate = true;
      cursor = (cursor + 1) % 104;
    }
  };
}
