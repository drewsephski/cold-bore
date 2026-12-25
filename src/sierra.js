import * as T from "three";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

export async function sierra() {
  const context = document.getElementById("world").getContext("webgl2", {
    antialias: true,
    powerPreference: "high-performance",
  });
  if (!context) throw Error("WebGL2 unavailable");
  const ktx = new KTX2Loader().setWorkerLimit(2).detectSupport({
    extensions: {
      get: (name) => context.getExtension(name),
      has: (name) => !!context.getExtension(name),
    },
  });
  try {
    const result = await new GLTFLoader()
      .setMeshoptDecoder(MeshoptDecoder)
      .setKTX2Loader(ktx)
      .loadAsync("sierra.glb");
    return result.scene.children[0];
  } finally {
    ktx.dispose();
  }
}

// Fit the model's relaxed A pose to the vertical bind pose of the Ranger rig.
// Weight transitions straddle each joint. Arms are realigned before animation.
export function fit(mesh, rig) {
  let ref;
  rig.traverse((o) => {
    if (o.isSkinnedMesh) ref = o;
  });
  const bone = Object.fromEntries(
    ref.skeleton.bones.map((b, i) => [b.name, i]),
  );
  const geo = mesh.geometry,
    p = geo.attributes.position;
  const ids = [],
    weights = [],
    colors = [];
  const ramp = (x, mid, width) =>
    T.MathUtils.smoothstep(x, mid - width, mid + width);
  for (let i = 0; i < p.count; i++) {
    let x = -p.getX(i) * 0.96,
      y = (p.getY(i) + 0.9564) * 0.96,
      z = -p.getZ(i) * 0.96;
    const u = Math.abs(x),
      s = x < 0 ? -1 : 1,
      side = s === -1 ? "L" : "R";
    let a = "Hips",
      b = "Spine",
      v = ramp(y, 0.99, 0.12);
    // Fade weights into the armpit without pulling the vest into the elbow.
    const seam = 0.207 + 0.057 * ramp(1.2 - y, 0.14, 0.19);
    const bind =
      ramp(u, seam, 0.015 + 0.059 * ramp(y, 1.135, 0.115)) *
      (1 - ramp(y, 1.45, 0.09));
    const arm = y > 0.69 && y < 1.54 && bind > 0;
    let torso = 0;
    if (arm) {
      x -= s * bind * Math.min(0.161, 0.042 + Math.max(0, 1.4 - y) * 0.31);
      y -= bind * Math.max(0, 1.39 - y) * 0.085;
      z += bind * 0.058;
      if (y > 0.94) {
        a = "Elbow" + side;
        b = "Shoulder" + side;
        v = ramp(y, 1.112, 0.113);
        torso = 1 - bind;
      } else {
        a = "Hand" + side;
        b = "Elbow" + side;
        v = ramp(y, 0.82, 0.061);
      }
    } else if (y > 1.31) {
      a = "Spine";
      b = "Head";
      v = ramp(y, 1.532, 0.06);
    } else if (y < 0.94) {
      z -= 0.052 * (1 - ramp(y, 0.4, 0.29));
      if (y > 0.65) {
        a = "Hip" + side;
        b = "Hips";
        v = ramp(y, 0.83, 0.1);
      } else if (y > 0.29) {
        a = "Knee" + side;
        b = "Hip" + side;
        v = ramp(y, 0.497, 0.098);
      } else {
        a = "Foot" + side;
        b = "Knee" + side;
        v = ramp(y, 0.149, 0.068);
      }
    }
    p.setXYZ(i, x, y, z);
    ids.push(bone[a], bone[b], bone.Spine, 0);
    weights.push((1 - v) * (1 - torso), v * (1 - torso), torso, 0);
    const glove = arm ? 1 - ramp(y, 0.834, 0.039) : 0;
    const face = ramp(y, 1.506, 0.048) * (1 - ramp(y, 1.69, 0.025));
    const vest =
      ramp(y, 0.99, 0.06) * (1 - ramp(y, 1.41, 0.08)) * (arm ? 1 - bind : 1);
    const t =
      (0.53 + 0.47 * ramp(y, 0.23, 0.28)) *
      (1 - 0.83 * glove) *
      (1 - 0.55 * vest);
    colors.push(
      t * (0.32 + 0.68 * face),
      t * (0.45 + 0.55 * face),
      t * (0.66 + 0.34 * face),
    );
  }
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(ids, 4));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  mesh.material.vertexColors = true;
  mesh.material.name = "camo";
  mesh.material.metalness = 0.28;
  mesh.material.normalScale.set(0.74, 0.74);
  const skin = new T.SkinnedMesh(geo, mesh.material);
  skin.frustumCulled = false;
  skin.bind(ref.skeleton, new T.Matrix4());
  rig.getObjectByName("Ranger")?.removeFromParent();
  rig.add(skin);
}
