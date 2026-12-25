import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { report } from "../src/benchmark.js";
import { handling } from "../src/handling.js";
import { weapons } from "../src/arsenal.js";
import { Motion } from "../src/motion.js";
import { newGame, clean } from "../src/game.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { gunzipSync } from "node:zlib";
import { fit } from "../src/sierra.js";
import * as T from "three";

test("Sierra ships compressed textures and a normalized, articulated skin", async () => {
  const bytes = readFileSync("assets/sierra.glb");
  assert.deepEqual(bytes, readFileSync("docs/sierra.glb"));
  assert.ok(bytes.length < 900000);
  const json = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)));
  assert.equal(
    json.images.filter((i) => i.mimeType === "image/ktx2").length,
    3,
  );
  // Decode the actual geometry offline. The browser test exercises the Basis worker.
  const ext =
    json.bufferViews[
      json.accessors[json.meshes[0].primitives[0].attributes.POSITION]
        .bufferView
    ].extensions.EXT_meshopt_compression;
  const offset = 28 + bytes.readUInt32LE(12) + ext.byteOffset;
  const buffer = new Uint8Array(ext.count * ext.byteStride);
  await MeshoptDecoder.ready;
  MeshoptDecoder.decodeGltfBuffer(
    buffer,
    ext.count,
    ext.byteStride,
    bytes.subarray(offset, offset + ext.byteLength),
    ext.mode,
    ext.filter,
  );
  const geo = new T.BufferGeometry();
  const pos = new T.InterleavedBuffer(
    new Float32Array(buffer.buffer),
    ext.byteStride / 4,
  );
  geo.setAttribute("position", new T.InterleavedBufferAttribute(pos, 3, 0));
  const kit = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(
      Uint8Array.from(gunzipSync(readFileSync("assets/kit06.glb.gz"))).buffer,
      "",
    );
  const root = kit.scene.getObjectByName("RangerRig");
  fit(new T.Mesh(geo, new T.MeshStandardMaterial()), root);
  const skin = root.children.find((c) => c.isSkinnedMesh);
  assert.ok(skin);
  assert.ok(geo.boundingSphere.radius > 0.8 && geo.boundingSphere.radius < 1.3);
  const { skinIndex, skinWeight } = geo.attributes;
  assert.equal(new Set(skinIndex.array).size, skin.skeleton.bones.length);
  for (let i = 0; i < skinWeight.count; i++)
    assert.ok(
      Math.abs(
        skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) - 1,
      ) < 1e-5,
    );
});
test("handling returns to neutral on completion and cancellation on all four slots", () => {
  const poses = new Set();
  weapons.forEach((w, weapon) => {
    const base = { weapon, draw: 0, cool: 0, reload: 0 };
    const rest = handling(base);
    assert.deepEqual(rest, handling({ ...base, reload: w.reload }));
    poses.add(handling({ ...base, reload: w.reload * 0.55 }).cant);
    for (let i = 0; i <= 100; i++)
      assert.ok(
        Object.values(
          handling({ ...base, reload: (w.reload * i) / 100 }),
        ).every(Number.isFinite),
      );
  });
  assert.equal(poses.size, 4);
});
test("30-second report averages frame times and uses the slowest percent for lows", () => {
  const r = report(
    Array.from({ length: 200 }, (_, i) => ({
      ms: i < 2 ? 50 : 16,
      calls: 83,
      triangles: 19421,
    })),
    2,
    1200,
    820,
  );
  assert.deepEqual(
    [r.fps, r.low, r.ms, r.recommendation],
    ["61.2", "20.0", "16.34", 0],
  );
  assert.equal(report([], 1), null);
});
test("uneven snapshots and a skipped packet expand the bounded playback buffer, then it recovers", () => {
  const motion = new Motion(),
    g = newGame(),
    input = clean();
  g.phase = "live";
  let now = 0;
  function packet(ms, step = 0.05) {
    g.time += step;
    now += ms;
    const old = g.players;
    g.players = old.map((p) => ({ ...p }));
    const x = (g.players[1].x += 0.02);
    const s = motion.draw(g, 0, input, 0.016, now, 88);
    assert.equal(g.players[1].x, x);
    assert.ok(Number.isFinite(s.players[1].x));
    assert.ok(motion.delay >= 50 && motion.delay <= 115);
  }
  for (let i = 0; i < 24; i++) packet(i % 2 ? 15 : 85);
  packet(170, 0.1);
  assert.ok(motion.delay >= 95);
  for (let i = 0; i < 100; i++) packet(50);
  assert.ok(motion.delay < 67);
});
