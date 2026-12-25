import test from "node:test";
import assert from "node:assert/strict";
import { Look, gain } from "../src/look.js";
import { newGame, clean, step, move } from "../src/game.js";
import { solids, blocked, bounds } from "../src/maps.js";
import { setup, rivalScore } from "../src/rules.js";
import { voted } from "../src/party.js";
import { Motion } from "../src/motion.js";
const make = (f, r, n = 4, map = 0) => {
  let g = newGame(
    "duel",
    0,
    undefined,
    setup(f, r, map, ["A", "B", "C", "D"].slice(0, n)),
  );
  g.phase = "live";
  g.timer = 120;
  return g;
};
const tick = (g, count) => {
  for (let i = 0; i < count; i++)
    step(
      g,
      g.players.map((p) => clean({ yaw: p.yaw })),
    );
};
function hit(g, id, j) {
  const v = g.players[j];
  g.bullets.push({
    origin: { x: v.x, y: 1.64, z: v.z + 1 },
    x: v.x,
    y: 1.64,
    z: v.z + 1,
    vx: 0,
    vy: 0,
    vz: -120,
    slot: 2,
    id,
    life: 0,
    from: g.players.map((o) => ({ ...o })),
  });
  tick(g, 1);
}
test("2v2 ignores teammates, survives a partial elimination, awards both allies", () => {
  const g = make(1, 0);
  hit(g, 0, 2);
  assert.equal(g.players[2].hp, 100);
  hit(g, 0, 1);
  assert.equal(g.phase, "live");
  assert.equal(g.players[1].hp, 0);
  hit(g, 2, 3);
  assert.equal(g.phase, "result");
  assert.deepEqual(g.scores, [1, 0, 1, 0]);
  assert.equal(g.replay.victim, 3);
  tick(g, 245);
  assert.ok(g.players.every((q) => q.hp === 100));
});
test("FFA scores only the last survivor, including three seats", () => {
  for (const n of [3, 4]) {
    const g = make(2, 2, n);
    for (let i = 0; i < n - 1; i++) hit(g, n - 1, i);
    assert.equal(g.scores.at(-1), 1);
    assert.equal(rivalScore(g, 0), 1);
    assert.equal(g.winner, n - 1);
  }
});
test("respawn protects new lives and ends at 15 only", () => {
  const g = make(2, 1);
  g.scores[2] = 13;
  hit(g, 2, 3);
  assert.equal(g.phase, "live");
  tick(g, 155);
  assert.equal(g.players[3].life, 1);
  hit(g, 2, 3);
  assert.equal(g.players[3].hp, 100);
  tick(g, 90);
  hit(g, 2, 3);
  assert.equal(g.scores[2], 15);
  tick(g, 250);
  assert.equal(g.phase, "over");
});
test("elimination ends at five, hardcore ends at three", () => {
  for (const [rule, n] of [
    [0, 5],
    [2, 3],
  ]) {
    const g = make(0, rule, 2);
    for (let k = 1; k <= n; k++) {
      hit(g, 0, 1);
      tick(g, 430);
      assert.equal(g.scores[0], k);
      assert.equal(g.phase, k === n ? "over" : "live");
    }
  }
});
test("every map spawns all seats on clear decks with working prediction", () => {
  for (let m = 0; m < 3; m++)
    for (let f = 0; f < 3; f++) {
      const g = make(f, 0, f ? 4 : 2, m);
      for (const p of g.players) {
        assert(!blocked(solids(m, f === 2), p.x, p.z), JSON.stringify(p));
        const [x, X, z, Z] = bounds("duel", p.deck);
        const projected = new Motion().draw(
          g,
          p.id,
          clean({ z: 1, yaw: p.yaw }),
          1 / 60,
          100,
          60,
        );
        assert.equal(projected.players.length, g.players.length);
        for (let i = 0; i < 300; i++)
          move(p, clean({ yaw: p.yaw, z: 1 }), "duel", false, 1 / 60, g);
        assert(p.x >= x && p.x <= X && p.z >= z && p.z <= Z);
      }
    }
});
test("gain follows optical magnification for both devices during zoom", () => {
  for (const d of [0, 1])
    for (const base of [55, 68, 92])
      for (const fov of [base, 40, 18, 9.6]) {
        const value =
          gain(fov, base, d, 1, 0.5, 1) / Math.tan((fov * Math.PI) / 360);
        assert(
          Math.abs(
            value -
              gain(base, base, d, 1, 0, 1) / Math.tan((base * Math.PI) / 360),
          ) < 1e-9,
        );
      }
});
test("cursor warps are discarded without residual spin, small motions stay linear", () => {
  const l = new Look(),
    p = { yaw: 0, pitch: 0 };
  l.turn(p, 689, -445, 11, 0.001);
  assert.equal(p.yaw, 0);
  for (let k = 0; k < 30; k++) l.turn(p, 1, -1, 12 + k, 0.001);
  assert(Math.abs(p.yaw - 0.03) < 1e-8);
  l.reset();
  l.turn(p, -376, 10, 240, 0.001);
  assert(Math.abs(p.yaw - 0.03) < 1e-8);
});
test("sniper uses the displayed scoped ray even if input moves before the next tick", () => {
  const g = make(0, 2, 2);
  g.players[0].scope = 0.8;
  step(g, [
    clean({ scope: true, fire: true, ray: { yaw: 0, pitch: 0 }, yaw: 0.3 }),
    clean(),
  ]);
  assert.equal(g.bullets[0].vx, 0);
});
test("map votes, capacity and team counts", () => {
  assert.equal(voted([{ vote: 0 }, { vote: 1 }, { vote: 1 }], 0), 1);
  assert.throws(() => setup(1, 0, 0, ["a", "b", "c"]));
  assert.throws(() => setup(2, 0, 0, ["a", "b", "c", "d", "e"]));
});
import { Trigger, consume } from "../src/protocol.js";
test("a dropped tap retries until consumed exactly once, with original aim", () => {
  const t = new Trigger(),
    p = { ack: 0 };
  const first = t.packet({ fire: true, ray: { yaw: 1, pitch: 0 } }, 0, 0);
  const retry = clean(
    t.packet({ fire: false, ray: { yaw: 0, pitch: 1 } }, 0, 90),
  );
  assert.equal(retry.ray.yaw, 1);
  assert.equal(consume(p, retry).fire, true);
  assert.equal(consume(p, first).fire, false);
  assert.equal(t.packet({ fire: false }, p.ack, 100).fire, false);
  assert.equal(
    consume(p, clean(t.packet({ fire: true }, p.ack, 120))).fire,
    true,
  );
  assert.equal(t.packet({ fire: false }, 0, 1900).fire, false);
});
