import test from "node:test";
import assert from "node:assert/strict";
import { party } from "../src/party.js";
// In-memory MQTT transport exercises actual room encryption, routing and UI events.
const clients = new Set();
class BrokerSocket {
  readyState = 1;
  bufferedAmount = 0;
  constructor() {
    clients.add(this);
    queueMicrotask(() => this.onopen());
  }
  deliver(data) {
    queueMicrotask(
      () =>
        this.readyState === 1 &&
        this.onmessage({ data: Uint8Array.from(data).buffer }),
    );
  }
  send(bytes) {
    const type = bytes[0];
    if (type === 16) return this.deliver([32, 2, 0, 0]);
    let cursor = 1;
    while (bytes[cursor++] & 128) {}
    if (type === 130) cursor += 2;
    const length = bytes[cursor] * 256 + bytes[cursor + 1];
    const topic = new TextDecoder().decode(
      bytes.slice(cursor + 2, cursor + 2 + length),
    );
    if (type === 130) {
      this.topic = topic;
      return this.deliver([144, 3, 0, 1, 0]);
    }
    if (type === 48)
      for (const peer of clients) if (peer.topic === topic) peer.deliver(bytes);
  }
  close() {
    clients.delete(this);
    this.readyState = 3;
    this.onclose();
  }
}
async function until(fn) {
  for (let i = 0; i < 350; i++) {
    if (fn()) return;
    await new Promise((r) => setTimeout(r, 10));
  }
  assert.ok(fn(), "Timed out: " + fn);
}
test("encrypted four-player lifecycle rejects a fifth seat and resets after a unanimous rematch", async (t) => {
  const original = globalThis.WebSocket;
  globalThis.WebSocket = BrokerSocket;
  const p = [];
  t.after(async () => {
    p.forEach((x) => x.room.close());
    await new Promise((r) => setTimeout(r, 10));
    globalThis.WebSocket = original;
  });
  function add(key) {
    const client = { inputs: [], matches: [], resets: 0 };
    p.push(client);
    client.room = party(
      key,
      "Player " + p.length,
      { format: 1, rule: 0, map: 0 },
      {
        lobby(s) {
          client.lobby = s;
        },
        reset() {
          client.resets++;
        },
        input(j, m) {
          client.inputs.push({ j, m });
        },
        begin(m, id) {
          client.matches.push({ m, id });
        },
        state(g) {
          client.world = g;
        },
        error(s) {
          client.error = s;
        },
      },
    );
    return client;
  }
  const host = add("");
  await until(() => host.lobby);
  const key = host.lobby.key;
  for (let i = 0; i < 3; i++) add(key);
  await until(() => p.every((x) => x.lobby?.seats.length === 4));
  const full = add(key);
  await until(() => full.error);
  assert.match(full.error, /full/);
  const group = p.slice(0, 4);
  for (const guest of group.slice(1)) guest.room.vote(2);
  await until(() => host.lobby.seats.filter((s) => s.vote === 2).length === 3);
  group.forEach((x) => x.room.ready());
  await until(() => group.every((x) => x.matches.length === 1));
  assert.ok(group.every((x) => x.matches[0].m.map === 2));
  assert.equal(new Set(group.map((x) => x.matches[0].id)).size, 4);
  assert.equal(host.room.waiting, 4);
  for (const client of group) client.room.rendered();
  for (const c of group.slice(1, 3))
    c.room.send({ type: "input", input: { fire: false } });
  await until(() => host.room.waiting === 1);
  host.inputs = [];
  p[3].room.send({ type: "input", input: { fire: true } });
  await until(() => host.inputs.length === 1);
  assert.equal(host.room.waiting, 0);
  assert.equal(host.inputs[0].j, p[3].matches[0].id);
  host.room.send({ type: "state", g: { phase: "over" } });
  await until(() => group.slice(1).every((x) => x.world?.phase === "over"));
  group.forEach((x) => x.room.rematch());
  await until(() => group.every((x) => x.resets === 1));
  group.forEach((x) => x.room.ready());
  await until(() => group.every((x) => x.matches.length === 2));
  p[3].room.close();
  await until(() =>
    group
      .slice(0, 3)
      .every((x) => x.resets === 2 && x.lobby.seats.length === 3),
  );
});
