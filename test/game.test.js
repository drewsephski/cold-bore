import test from "node:test";
import assert from "node:assert/strict";
import { clean, newGame, step, dt, move, distance } from "../src/game.js";
import { bot, path } from "../src/bot.js";
import { vault, exit } from "../src/maps.js";
const live = (mode = "duel") => {
  const g = newGame(mode);
  g.phase = "live";
  g.timer = 120;
  return g;
};
function tick(g, n, i = {}, j = {}) {
  for (let k = 0; k < n; k++) step(g, [clean(i), clean(j)]);
}
test("bullet travels, drops and strikes after crossing the gap", () => {
  const g = live();
  g.players[1].x = 2;
  tick(g, 20, { scope: true, focus: true });
  tick(g, 1, { scope: true, focus: true, fire: true });
  assert.equal(g.players[1].hp, 100);
  const b = g.bullets[0];
  tick(g, 5);
  assert.ok(b.y < 1.64);
  tick(g, 10);
  assert.equal(g.winner, 0);
});
test("cover stops shots and sprint exhausts player", () => {
  const g = live();
  g.players[0].x = g.players[1].x = 6;
  tick(g, 30, { scope: true, focus: true });
  tick(g, 1, { scope: true, fire: true });
  tick(g, 20);
  assert.equal(g.players[1].hp, 100);
  assert.ok(g.events.find((e) => e.type === "dust"));
  const p = g.players[0];
  p.x = 10;
  tick(g, 380, { run: true, z: 1 });
  assert.ok(p.winded);
  assert.ok(p.z >= 64.75);
});
test("cash requires uninterrupted work, then extraction, then role swap", () => {
  const g = live("heist");
  Object.assign(g.players[0], vault);
  tick(g, 80, { use: true });
  tick(g, 1);
  assert.equal(g.progress, 0);
  tick(g, 245, { use: true });
  assert.ok(g.loot);
  Object.assign(g.players[0], exit);
  tick(g, 95, { use: true });
  assert.equal(g.winner, 0);
  tick(g, 250);
  assert.equal(g.robber, 1);
  assert.equal(g.round, 2);
});
test("bot robber can navigate around the central sculpture", () => {
  const g = live("heist");
  g.robber = 1;
  g.players[1].z = 25;
  const ai = bot();
  for (let k = 0; k < 2200 && g.phase === "live"; k++) {
    g.players[0].x = 40;
    g.players[0].z = 40;
    const input = ai(g);
    move(g.players[1], input, "heist", g.loot, dt);
    if (distance(g.players[1], g.loot ? exit : vault) < 2.65 && input.use) {
      if (g.loot) return;
      g.loot = true;
    }
  }
  assert.fail("bot did not reach both objectives");
});
test("hunter takes bank timeout, duel timeouts are draws", () => {
  for (const mode of ["duel", "heist"]) {
    const g = live(mode);
    g.timer = 0.001;
    tick(g, 1);
    assert.equal(g.winner, mode === "duel" ? -1 : 1);
  }
});
test("bolt and magazine prevent immediate repeat fire", () => {
  const g = live();
  const reserve = g.players[0].spare;
  tick(g, 45, { fire: true, pitch: 0.45 });
  assert.equal(g.players[0].ammo, 4);
  tick(g, 55);
  tick(g, 170, { reload: true });
  assert.equal(g.players[0].ammo, 5);
  assert.equal(g.players[0].spare, reserve - 1);
});
test("third won round ends match", () => {
  const g = live("heist");
  g.scores[1] = 2;
  g.timer = 0.001;
  tick(g, 255);
  assert.equal(g.phase, "over");
  assert.equal(g.scores[1], 3);
});
test("guest controls are bounded and cannot set health or coordinates", () => {
  const i = clean({ hp: 500, x: 100, z: -Infinity, yaw: NaN, pitch: 200 });
  assert.equal(i.hp, undefined);
  assert.equal(i.x, 1);
  assert.equal(i.z, 0);
  assert.equal(i.yaw, 0);
  assert.ok(i.pitch < 1.5);
});
