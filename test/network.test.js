import { test } from "node:test";
import assert from "node:assert/strict";
import { newGame, clean } from "../src/game.js";
import { History, Motion } from "../src/motion.js";
import { envelope } from "../src/rooms.js";
import { meter, alias } from "../src/protocol.js";
test("room packets are authenticated and isolated by invite", async () => {
  const a = await envelope("test room a"),
    b = await envelope("test room b");
  const packet = await a.seal({ ping: 45 });
  assert.deepEqual(await a.read(packet), { ping: 45 });
  await assert.rejects(b.read(packet));
  assert.notEqual(a.topic, b.topic);
});
test("guest predicts without moving the authoritative player; history is bounded", () => {
  const g = newGame();
  g.phase = "live";
  const before = g.players[1].z,
    m = new Motion(),
    h = new History();
  const v = m.draw(g, 1, clean({ z: 1, yaw: Math.PI }), 1 / 60, 250, 75);
  assert.ok(v.players[1].z > before);
  assert.equal(g.players[1].z, before);
  for (let j = 0; j < 40; j++) {
    g.players[1].x = j;
    h.record(g);
  }
  assert.equal(h.lookup(1, 100).x, 33);
  assert.equal(h.lookup(1, 900).x, 28);
});
test("ping ignores outdated echoes; callsigns are plain text", () => {
  let latest, ms;
  const m = meter(
    (x) => (latest = x),
    (x) => (ms = x),
  );
  m.tick(1500);
  m.tick(3200);
  m.accept({ type: "pong", n: 1 }, 3300);
  assert.equal(ms, undefined);
  m.accept({ type: "pong", n: latest.n }, 3260);
  assert.equal(ms, 60);
  assert.equal(alias("<i>Drew</i>"), "iDrewi");
});
