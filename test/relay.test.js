import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { relay } from "../src/relay.js";
import { newGame, step, clean } from "../src/game.js";
test(
  "two network clients join a private bank heist, fire and synchronize the hit",
  { timeout: 15000 },
  async (t) => {
    const child = spawn("node_modules/.bin/bun", ["server.js"], {
      env: { ...process.env, PORT: "0" },
    });
    t.after(() => child.kill());
    const [line] = await once(child.stdout, "data");
    const port = line.toString().match(/localhost:(\d+)/)[1];
    const url = "ws://127.0.0.1:" + port + "/rooms";
    const game = newGame("heist", 1);
    game.phase = "live";
    game.timer = 150;
    game.players[0].x = game.players[1].x = 2;
    game.players[1].scope = 1;
    await new Promise((resolve, reject) => {
      let guest;
      const host = relay(
        url,
        "",
        (key) => {
          guest = relay(
            url,
            key,
            () => {},
            () => {},
            (msg) => {
              if (msg.type === "begin")
                guest.send({
                  type: "input",
                  input: clean({ fire: true, scope: true }),
                });
              else if (msg.type === "state") {
                try {
                  assert.equal(msg.g.winner, 1);
                  assert.equal(msg.g.players[0].hp, 0);
                  resolve();
                } catch (e) {
                  reject(e);
                }
              }
            },
            reject,
          );
        },
        () => host.send({ type: "begin" }),
        (msg) => {
          const controls = clean(msg.input);
          for (let j = 0; j < 10; j++) {
            step(game, [clean(), controls]);
            controls.fire = false;
          }
          host.send({ type: "state", g: game });
        },
        reject,
      );
      t.after(() => {
        host.close();
        guest?.close();
      });
    });
  },
);
