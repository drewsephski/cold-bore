import { test } from "node:test";
import assert from "node:assert/strict";
import { newGame, step, clean, gravity } from "../src/game.js";
import { weapons, buttons, press } from "../src/arsenal.js";
import { playback, sample, Director } from "../src/replay.js";
import { firearm, soldier, pose } from "../src/models.js";
import * as T from "three";
const start = (slot = 0) => {
  const g = newGame("heist", 0, [slot, 3]);
  g.phase = "live";
  g.timer = 100;
  g.players[0].x = g.players[1].x = 2;
  return g;
};
function run(g, n, i = {}, j = {}) {
  for (let k = 0; k < n; k++) step(g, [clean(i), clean(j)]);
}
test("Space toggle, hold option, RMB and keyboard fire coexist", () => {
  const k = {};
  press(k, "Space", true);
  press(k, "Space", true);
  k.Space = false;
  assert.equal(buttons(k, true).scope, true);
  press(k, "Space", true);
  k.Space = false;
  assert.equal(buttons(k, true).scope, false);
  press(k, "Mouse2", true);
  press(k, "KeyF", true);
  assert.deepEqual(buttons(k, true), { scope: true, held: true });
  k.Mouse2 = false;
  press(k, "Space", false);
  assert.equal(buttons(k, false).scope, true);
  k.Space = false;
  assert.equal(buttons(k, false).scope, false);
});
test("heist players independently choose weapons, duels force sniper", () => {
  const g = newGame("duel", 0, [0, 1]);
  run(g, 210, { slot: 0 }, { slot: 3 });
  assert.deepEqual(
    g.players.map((p) => p.weapon),
    [2, 2],
  );
  const h = start(1);
  run(h, 2, {}, { slot: 2 });
  assert.deepEqual(
    h.players.map((p) => p.weapon),
    [1, 2],
  );
  for (const n of [-1, 4, 999, "1", NaN, 0.5])
    assert.equal(clean({ slot: n }).slot, undefined);
});
test("switch cancels reload and preserves each magazine", () => {
  const g = start(1),
    p = g.players[0];
  run(g, 1, { fire: true, pitch: 0.56 });
  run(g, 24, { reload: true });
  assert.ok(p.reload > 0);
  run(g, 30, { slot: 0 });
  assert.equal(p.reload, 0);
  assert.equal(p.ammo, 30);
  run(g, 1, { fire: true, pitch: 0.56 });
  run(g, 30, { slot: 1 });
  assert.equal(p.ammo, 14);
  run(g, 95, { reload: true });
  assert.equal(p.ammo, 15);
  assert.equal(p.spare, 44);
  run(g, 2, { slot: 0, held: true });
  assert.equal(p.ammo, 29);
});
test("only the automatic weapon keeps firing on a held trigger", () => {
  for (let i = 0; i < 4; i++) {
    const g = start(i);
    run(g, 1, { pitch: 0.7, fire: true });
    run(g, 60, { pitch: 0.7, held: true });
    assert.equal(g.stats[0].shots, i === 3 ? 11 : 1);
    assert.equal(g.players[0].ammo, weapons[i].capacity - g.stats[0].shots);
  }
});
test("finishing round records ballistics even after switching mid-flight", () => {
  const g = start(2);
  run(g, 20, { scope: true, focus: true });
  run(g, 1, { scope: true, focus: true, fire: true });
  run(g, 8, { slot: 0 });
  const shot = g.replay;
  assert.equal(shot.slot, 2);
  assert.equal(g.players[0].weapon, 0);
  assert.equal(g.scores[0], 1);
  assert.deepEqual(sample(shot, 0).toArray(), Object.values(shot.origin));
  assert.ok(
    sample(shot, 1).distanceTo(new T.Vector3(...Object.values(shot.impact))) <
      1e-6,
  );
  const sag = sample(shot, 0.5).y - (shot.origin.y + shot.impact.y) / 2;
  assert.ok(Math.abs(sag - (gravity * shot.flight ** 2) / 8) < 1e-7);
  const director = new Director(),
    scene = new T.Scene(),
    cam = new T.PerspectiveCamera();
  run(g, 45);
  let r = playback(g);
  assert.ok(r.u > 0 && r.u < 1);
  director.stage(scene, cam, g, r);
  assert.ok(cam.position.toArray().every(Number.isFinite));
  run(g, 90);
  r = playback(g);
  assert.equal(r.u, 1);
  run(g, 48);
  assert.equal(playback(g), null);
  run(g, 64);
  assert.equal(g.replay, null);
  assert.equal(g.stats[0].damage, 100);
});
test("models and articulated actor have finite world transforms at every slot", () => {
  const actor = soldier();
  for (const [slot, w] of weapons.entries()) {
    const gun = firearm(slot);
    const player = start(slot).players[0];
    pose(actor, player, 1, false, 0.32);
    for (const obj of [actor, gun]) {
      obj.updateMatrixWorld(true);
      obj.traverse((p) =>
        assert.ok(p.matrixWorld.elements.every(Number.isFinite)),
      );
    }
    assert.deepEqual(
      actor.userData.guns.map((g) => g.visible),
      weapons.map((o) => o === w),
    );
  }
});
test("private host keeps the same invitation after a failed WebRTC handshake", async (t) => {
  const { EventEmitter } = await import("node:events");
  const { connect } = await import("../src/net.js");
  let peer,
    key,
    opened = 0,
    errors = 0;
  class Peer extends EventEmitter {
    constructor() {
      super();
      peer = this;
    }
    destroy() {}
  }
  global.document = { body: { dataset: {} } };
  global.window = { Peer, RTCPeerConnection: true };
  t.after(() => {
    delete global.document;
    delete global.window;
  });
  const session = connect(
    "",
    (k) => (key = k),
    () => opened++,
    () => {},
    () => errors++,
  );
  t.after(() => session.close());
  await Promise.resolve();
  peer.emit("open");
  const first = key;
  const attempt = () => {
    const c = new EventEmitter();
    c.close = () => {};
    peer.emit("connection", c);
    return c;
  };
  attempt().emit("close");
  attempt().emit("open");
  assert.equal(key, first);
  assert.equal(key.length, 8);
  assert.equal(errors, 0);
  assert.equal(opened, 1);
});
