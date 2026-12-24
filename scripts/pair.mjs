// Separate CI machines share only the invite. No player information or keys
// are logged. Fast-forward breaks, but require every score over the network.
import { rooms } from "../src/rooms.js";
import { endpoint } from "../src/endpoint.js";
import { newGame, step, clean } from "../src/game.js";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const host = process.env.SEAT === "host";
const invite = createHash("sha256")
  .update("cb-test" + process.env.PAIR)
  .digest("hex")
  .slice(0, 16);
let mode = 0,
  round = 0,
  g,
  closed = false,
  lastMsg,
  session,
  ready = false;
const modes = ["heist", "duel"];
const abort = setTimeout(() => {
  console.error("Timeout", mode, round);
  process.exit(1);
}, 105000);
function finish() {
  clearTimeout(abort);
  clearInterval(repeat);
  setTimeout(() => session.close(), 1200);
}
function send(m) {
  lastMsg = m;
  session.send(m);
}
function receive(m) {
  if (m.type === "setup" && !host) {
    ready = true;
    send({ type: "ready" });
    return;
  }
  if (m.type === "done" && host) {
    send({ type: "end" });
    finish();
    return;
  }
  if (m.type === "end" && !host) {
    finish();
    return;
  }
  if (
    host &&
    ((m.type === "ready" && !ready) ||
      (m.type === "advance" && m.round === round && m.mode === mode))
  ) {
    ready = true;
    if (round === 3) {
      mode++;
      round = 0;
    }
    if (!round) g = newGame(modes[mode], 1);
    const yaw = g.players[1].yaw;
    g.players[0].x = g.players[1].x = 2;
    for (let k = 0; k < 400 && g.phase !== "result"; k++) {
      step(g, [
        clean(),
        clean({ scope: true, focus: true, fire: k === 210, yaw }),
      ]);
    }
    assert.equal(g.winner, 1);
    while (g.phase === "result") step(g, [clean(), clean()]);
    round++;
    send({ type: "score", round, mode, g: structuredClone(g) });
  } else if (
    !host &&
    m.type === "score" &&
    m.mode === mode &&
    m.round === round + 1
  ) {
    assert.equal(m.g.scores[1], ++round);
    assert.equal(m.g.mode, modes[mode]);
    console.log(m.g.mode, round, "synchronized");
    if (round === 3) {
      assert.equal(m.g.phase, "over");
      console.log("complete match", modes[mode]);
    }
    if (round === 3 && mode === 1) {
      send({ type: "done" });
      return;
    }
    const advance = { type: "advance", round, mode };
    if (round === 3) {
      mode++;
      round = 0;
    }
    if (round === 1 && !closed) {
      closed = true;
      session.reconnect();
      console.log("Testing reconnect");
    }
    send(advance);
  }
}
const repeat = setInterval(() => {
  if (lastMsg) session.send(lastMsg);
}, 1200);
session = rooms(
  endpoint,
  host ? "" : invite,
  () => console.log("Host subscribed"),
  () => {
    console.log("Joined");
    if (host) session.send({ type: "setup" });
  },
  receive,
  (e) => {
    console.error(e);
    process.exit(1);
  },
  console.log,
  invite,
);
