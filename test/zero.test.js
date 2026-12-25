import test from "node:test";
import assert from "node:assert/strict";
import { clean, newGame, step, eye } from "../src/game.js";
import { floorY, cover, doors, vault, panels } from "../src/maps.js";
import { senses, bot } from "../src/bot.js";
import { Tape } from "../src/tape.js";
import { defaults, record, translate } from "../src/profile.js";
import { Room } from "../worker/index.js";
function live() {
  const g = newGame("heist", 0, [0, 2]);
  g.timer = 150;
  g.phase = "live";
  return g;
}
test("senses respect view direction, sound, walls and blackout", () => {
  const g = live(),
    [a, b] = g.players;
  Object.assign(a, { x: 0, z: 12 });
  Object.assign(b, { x: 0, z: 9, yaw: 0 });
  assert.equal(senses(g, b, a).seeing, false);
  a.speed = 3;
  assert.equal(senses(g, b, a).hearing, "steps");
  a.low = true;
  assert.equal(senses(g, b, a).hearing, null);
  b.yaw = Math.PI;
  assert.ok(senses(g, b, a).seeing);
  b.z = -12;
  assert.equal(senses(g, b, a).seeing, false);
  b.x = a.x = 2;
  b.z = -17;
  a.z = 24;
  a.low = false;
  assert.ok(senses(g, b, a).seeing);
  g.power = false;
  assert.equal(senses(g, b, a).seeing, false);
  a.firedAt = g.time;
  assert.equal(senses(g, b, a).hearing, "shot");
});
test("security console toggles once per press and shutter obstruction agrees with visibility", () => {
  const g = live(),
    [p] = g.players;
  p.x = 13;
  p.z = -1.4;
  for (let i = 0; i < 20; i++) step(g, [clean({ use: true }), clean()]);
  assert.equal(g.power, false);
  step(g, [clean(), clean()]);
  Object.assign(p, { x: doors[0].x, z: -18 });
  const line = () =>
    cover("heist", { ...p, y: 1.1 }, { x: 0, y: 0, z: -3 }, 0, g);
  assert.ok(Number.isFinite(line()));
  step(g, [clean({ use: true }), clean()]);
  assert.equal(line(), Infinity);
  assert.ok(floorY(vault.x, vault.z) < -2);
  assert.ok(eye({ x: 12, z: 0 }) > 4);
});
test("shattering a panel persists through the round", () => {
  const g = live(),
    [p] = g.players;
  const pane = panels.find((x) => x.kind === "pane");
  Object.assign(p, { x: pane.x, z: pane.z + 1.3 });
  step(g, [clean({ fire: true }), clean()]);
  assert.ok(g.broken.includes(panels.indexOf(pane)));
  assert.ok(g.events.some((e) => e.type === "shatter"));
});
test("all bot styles can carry the loot to the side exits", () => {
  for (let style = 0; style < 4; style++) {
    const g = live(),
      ai = bot(1, style);
    g.robber = 1;
    g.players[1].z = 25;
    g.players[0].x = 39;
    g.players[0].z = 45;
    g.escape = { x: style % 2 ? 12 : -12, z: 30 };
    for (let i = 0; i < 5400 && g.phase === "live"; i++) {
      step(g, [clean(), ai(g)]);
      g.players[0].x = 39;
      g.players[0].z = 45;
    }
    assert.equal(
      g.stats[1].extractions,
      1,
      JSON.stringify([style, g.players[1], g.loot]),
    );
  }
});
test("recorded pre-shot motion interpolates and clears between rounds", () => {
  const g = live(),
    tape = new Tape();
  for (let j = 0; j <= 40; j++) {
    g.time = j * 0.05;
    g.players[0].x = j;
    tape.capture(g);
  }
  g.replay = { flight: 0.2 };
  assert.ok(tape.sample(g, 0)[0].x < tape.sample(g, 1)[0].x);
  g.round++;
  tape.capture(g);
  assert.equal(tape.frames.length, 1);
});
test("career keeps ten results and the longest elimination, bindings exchange actions", () => {
  const p = structuredClone(defaults);
  for (let i = 0; i < 14; i++)
    record(p, "duel", [3, 2], { longest: 150 - i, hits: 1 }, "Ghost");
  assert.equal(p.past.length, 10);
  assert.equal(p.totals.hits, 14);
  assert.equal(p.totals.longest, 150);
  assert.equal(translate("KeyW", { KeyW: "KeyF", KeyF: "KeyW" }), "KeyF");
});
test("Cloudflare room isolates destination and rejects oversize frames", () => {
  let got, closed;
  const ctx = {
    getWebSockets(tag) {
      return tag === "g"
        ? [
            {
              readyState: 1,
              send(m) {
                got = m;
              },
            },
          ]
        : [];
    },
  };
  const ws = {
    deserializeAttachment: () => "h",
    close(code) {
      closed = code;
    },
  };
  const room = new Room(ctx);
  room.webSocketMessage(ws, "test");
  assert.equal(got, "test");
  room.webSocketMessage(ws, "x".repeat(64001));
  assert.equal(closed, 1008);
});
test("dedicated squad broadcaster routes guest messages only to the host and host messages to all guests", () => {
  const sent = [];
  const sockets = (k) =>
    Array.from({ length: k === "h" ? 1 : 3 }, (_, i) => ({
      readyState: 1,
      send: (m) => sent.push([k, i, m]),
    }));
  const room = new Room({ getWebSockets: sockets });
  room.webSocketMessage({ deserializeAttachment: () => "g" }, "input");
  room.webSocketMessage({ deserializeAttachment: () => "h" }, "snapshot");
  assert.deepEqual(sent, [
    ["h", 0, "input"],
    ["g", 0, "snapshot"],
    ["g", 1, "snapshot"],
    ["g", 2, "snapshot"],
  ]);
  assert.equal(
    room.fetch({ url: "https://example.org/test/squad/g" }).status,
    409,
  );
});
