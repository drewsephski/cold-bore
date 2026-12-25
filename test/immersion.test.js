import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clean, newGame, eye, step, move } from "../src/game.js";
import { altitude, windows, resort, trail } from "../src/resort.js";
import { blocked, bounds, cover } from "../src/maps.js";
import { actionPose } from "../src/fieldkit.js";
import { Pacing, magnifications, magnifiedFov } from "../src/optics.js";
import { setup, valid, validMap } from "../src/rules.js";
import { voted } from "../src/party.js";
import { History } from "../src/motion.js";
import { weapons } from "../src/arsenal.js";
function valley(f = 0, n = 2) {
  const g = newGame(
    "duel",
    0,
    undefined,
    setup(f, 0, 3, ["A", "B", "C", "D"].slice(0, n)),
  );
  g.phase = "live";
  g.timer = 60;
  return g;
}
test("Deadfall vote does not authorize an invalid match format or rule", () => {
  assert.equal(valid(3), false);
  assert.equal(validMap(3), true);
  assert.equal(voted([{ vote: 3 }, { vote: 2 }, { vote: 3 }], 1), 3);
  assert.throws(() => setup(3, 2, 3, ["a", "b"]));
  assert.throws(() => setup(2, 3, 3, ["a", "b"]));
  assert.throws(() => setup(0, 0, 4, ["a", "b"]));
});
test("Deadfall spawns, historical aim points and walkable valley floor", () => {
  for (const [format, count] of [
    [0, 2],
    [1, 4],
    [2, 3],
    [2, 4],
  ]) {
    const g = valley(format, count),
      history = new History();
    history.record(g);
    for (const p of g.players) {
      assert.deepEqual(bounds("duel", p.deck, 3), [-89, 89, -89, 89]);
      assert.equal(blocked(resort, p.x, p.z), false);
      assert.equal(eye(p), eye(history.lookup(p.id, 100)));
      assert.equal(eye(p), 3.8 + 1.64);
    }
  }
  const g = valley(),
    p = g.players[0];
  p.x = 1;
  p.z = 50;
  for (let j = 0; j < 360; j++)
    move(p, clean({ z: 1 }), g.mode, false, 1 / 60, g);
  assert.ok(p.z < 34);
  assert.equal(eye(p), 1.64);
  assert.ok(
    cover("duel", { x: 1, z: 32, y: 1 }, { x: 0, z: 20, y: 0 }, 0, g) < 1,
  );
});
test("a bullet crosses the valley, hits the far player and enters replay", () => {
  const g = valley(),
    p = g.players[0];
  g.players[1].x = p.x;
  p.scope = 0.8;
  const ray = { yaw: 0, pitch: 0.0013 };
  step(g, [clean({ scope: true, fire: true, ray }), clean()]);
  for (let k = 0; k < 20; k++) step(g, [clean(), clean()]);
  assert.equal(g.winner, 0);
  assert.ok(g.replay.meters > 160);
});
test("lodge panes break once with unobstructed bullet travel through a window", () => {
  const g = valley(),
    b = windows[0],
    p = g.players[0];
  p.x = b.x;
  p.z = 61;
  p.scope = 1;
  step(g, [
    clean({ scope: true, fire: true, ray: { yaw: 0, pitch: 0 } }),
    clean(),
  ]);
  assert.ok(g.broken.includes(0));
  assert.equal(g.events.filter((e) => e.type === "shatter").length, 1);
  assert.equal(blocked(resort, b.x, b.z), true);
  assert.equal(blocked(resort, b.x, 63), false);
});
test("resort paths route around solid cover, fit through open doors and end on target", () => {
  for (const goal of [
    { x: 3, z: -61 },
    { x: -12, z: -55 },
    { x: 14, z: -69 },
    { x: 17, z: -64 },
  ]) {
    const route = trail({ x: -2, z: -82 }, goal);
    assert.ok(route.length > 0);
    for (const { x, z } of route) assert.equal(blocked(resort, x, z), false);
    assert.deepEqual(route.at(-1), goal);
  }
  assert.equal(altitude(23, 22), 0);
});
test("all weapon action tracks return home and distinguish empty reloads", () => {
  for (const [slot, w] of weapons.entries()) {
    const p = { reload: w.reload * 0.19, cool: 0 };
    assert.ok(actionPose(slot, { ...p, emptyReload: true }).rack > 0.95);
    assert.equal(actionPose(slot, p).rack, 0);
    assert.equal(actionPose(slot, { cool: 0, reload: 0 }).drop, 0);
    assert.ok(
      actionPose(slot, { cool: 0, reload: w.reload * 0.6 }).drop > 0.95,
    );
  }
  assert.equal(actionPose(2, { cool: 0.81 }).pull, 1);
  assert.equal(actionPose(2, { cool: 0.06 }).lift, 0);
});
test("optic magnification respects arbitrary FOV and resolution recovers after GPU load", () => {
  const tan = (x) => Math.tan((x * Math.PI) / 360);
  for (const fov of [55, 68, 92])
    for (const power of magnifications)
      assert.ok(
        Math.abs(tan(fov) / tan(magnifiedFov(fov, power)) - power) < 0.00001,
      );
  const monitor = new Pacing(1);
  for (let i = 0; i < 130; i++) monitor.frame(0.045, 1728);
  const low = monitor.cap;
  assert.ok(low < 1728 && low >= 760);
  for (let i = 0; i < 500; i++) monitor.frame(0.016, low);
  assert.ok(monitor.cap > low);
});
test("the published compressed GLB contains all moving parts and weighted skeletons", async () => {
  const pack = readFileSync("assets/kit06.glb.gz");
  assert.deepEqual(pack, readFileSync("docs/kit06.glb.gz"));
  const bytes = gunzipSync(pack);
  const { scene } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync(Uint8Array.from(bytes).buffer, "");
  for (const name of [
    "Scout",
    "Lock",
    "Box",
    "Nine",
    "Slide",
    "Carbine",
    "Compact",
    "GloveRig",
    "RangerRig",
    "HandR",
    "KneeL",
    "Thumb",
    "Digit3",
  ])
    assert.ok(scene.getObjectByName(name), name);
  let skins = 0;
  scene.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    skins++;
    const w = o.geometry.attributes.skinWeight;
    for (let j = 0; j < w.count; j++)
      assert.ok(
        Math.abs(w.getX(j) + w.getY(j) + w.getZ(j) + w.getW(j) - 1) < 0.00001,
      );
  });
  assert.ok(skins >= 4);
});
