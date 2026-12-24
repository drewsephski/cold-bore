import { rooms } from "../src/rooms.js";
import { endpoint as fallback } from "../src/endpoint.js";
import { newGame, step, clean } from "../src/game.js";
import assert from "node:assert/strict";
const endpoint = process.env.BROKER || fallback;
let guest, host;
const timer = setTimeout(() => {
  console.error("Timed out");
  process.exit(1);
}, 36000);
const fail = (e) => {
  console.error(e);
  process.exit(1);
};
let count = 0;
host = rooms(
  endpoint,
  "",
  (key) => {
    console.log("Host subscribed");
    guest = rooms(
      endpoint,
      key,
      () => {},
      () => console.log("Joined"),
      (m) => {
        if (m.type === "setup") guest.send({ type: "ready", at: Date.now() });
        if (m.type === "state") {
          try {
            assert.equal(m.g.winner, 1);
            assert.equal(m.g.players[0].hp, 0);
          } catch (e) {
            return fail(e);
          }
          count++;
          console.log(
            "Round synchronized",
            count,
            Date.now() - m.at,
            "ms roundtrip",
          );
          if (count === 2) {
            host.close();
            guest.close();
            clearTimeout(timer);
          } else guest.send({ type: "ready", at: Date.now() });
        }
      },
      fail,
      console.log,
    );
  },
  () => host.send({ type: "setup" }),
  (m) => {
    if (m.type !== "ready") return;
    console.log("ready after", Date.now() - m.at, "ms");
    const g = newGame(count ? "duel" : "heist", 1);
    g.phase = "live";
    g.timer = 150;
    g.players[0].x = g.players[1].x = 2;
    g.players[1].scope = 1;
    for (let k = 0; k < 25; k++)
      step(g, [
        clean(),
        clean({
          yaw: count ? Math.PI : 0,
          fire: k === 0,
          scope: true,
          focus: true,
        }),
      ]);
    host.send({ type: "state", g, at: m.at });
  },
  fail,
  console.log,
);
