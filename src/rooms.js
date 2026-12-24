import { subscribe, privateRelay } from "./mqtt.js";
// Broadcast carries only encrypted frames. The room code stays in the URL
// fragment. Distinct keys for the topic label and the game data.
const enc = new TextEncoder(),
  dec = new TextDecoder();
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const random = () =>
  Array.from(
    crypto.getRandomValues(new Uint8Array(16)),
    (x) => alphabet[x % 32],
  ).join("");
export async function envelope(key) {
  const digest = (prefix) =>
    crypto.subtle.digest("SHA-256", enc.encode(prefix + key));
  const topic =
    "realtime:cb3-" +
    Array.from(new Uint8Array(await digest("topic")), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join("");
  const aes = await crypto.subtle.importKey(
    "raw",
    await digest("match"),
    "AES-GCM",
    false,
    ["encrypt", "decrypt"],
  );
  return {
    topic,
    async seal(obj) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const cipher = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aes,
        enc.encode(JSON.stringify(obj)),
      );
      return btoa(String.fromCharCode(...iv, ...new Uint8Array(cipher)));
    },
    async read(value) {
      if (typeof value !== "string" || value.length > 64000)
        throw Error("frame");
      const bytes = Uint8Array.from(atob(value), (c) => c.charCodeAt(0));
      return JSON.parse(
        dec.decode(
          await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: bytes.slice(0, 12) },
            aes,
            bytes.slice(12),
          ),
        ),
      );
    },
  };
}
export function rooms(
  url,
  invite,
  ready,
  open,
  data,
  error,
  progress,
  hostKey,
) {
  const key = invite || hostKey || random(),
    me = random(),
    host = !invite;
  let transport,
    ws,
    box,
    joined = false,
    done = false,
    partner,
    attempts = 0,
    seq = 0,
    latest = 0,
    linked = false;
  let retry,
    deadline,
    beat,
    hello,
    lastSeen = 0,
    sendChain = Promise.resolve(),
    receiveChain = Promise.resolve();
  const pending = new Map(),
    arrived = new Set();
  let packet = 0;
  const flush = setInterval(() => {
    for (const m of pending.values()) transmit(m);
  }, 840);
  function close() {
    done = true;
    clearInterval(flush);
    clearInterval(beat);
    clearInterval(hello);
    clearTimeout(deadline);
    clearTimeout(retry);
    ws?.close();
  }
  function fail(reason) {
    if (!done) {
      close();
      error(reason);
    }
  }
  function send(m) {
    // The simulation clears effects and edge-triggered inputs after sending.
    // Snapshot before encryption queues work on the next microtask.
    if (m.type === "input" || m.type === "state") m = structuredClone(m);
    if (
      ["name", "setup", "begin", "ready", "rematch"].includes(m.type) ||
      (m.type === "state" && m.g.phase === "over")
    ) {
      m = { ...m, packet: ++packet };
      pending.set(packet, m);
    }
    transmit(m);
  }
  function transmit(m) {
    if (!joined || done || ws.readyState !== 1) return;
    const socket = ws;
    const frame = { from: me, to: partner, n: ++seq, m };
    sendChain = sendChain
      .then(async () => {
        const body = await box.seal(frame);
        if (!done && socket === ws && socket.readyState === 1)
          transport.publish(body);
      })
      .catch(() => socket.close());
  }
  const knock = () => send({ type: "knock" });
  function receive({ from, to, n, m }) {
    if (
      done ||
      from === me ||
      (to && to !== me) ||
      (partner && from !== partner) ||
      n <= latest ||
      !m
    )
      return;
    if (!partner) {
      if (m.type !== (host ? "knock" : "welcome")) return;
      partner = from;
    }
    latest = n;
    lastSeen = Date.now();
    if (host && m.type === "knock") send({ type: "welcome" });
    if (!linked) {
      linked = true;
      clearTimeout(deadline);
      clearInterval(hello);
      open();
    }
    if (m.type === "ack") {
      pending.delete(m.ack);
      return;
    }
    if (m.packet) {
      send({ type: "ack", ack: m.packet });
      if (arrived.has(m.packet)) return;
      arrived.add(m.packet);
    }
    if (!["knock", "welcome", "pulse"].includes(m.type)) data(m);
  }
  function dial() {
    if (done) return;
    let s;
    const owns = url.endsWith(".workers.dev");
    try {
      s = ws = owns
        ? new WebSocket(
            url + "/" + box.topic.split(":")[1] + "/" + (host ? "h" : "g"),
          )
        : new WebSocket(url, "mqtt");
    } catch {
      return fail("Unable to reach the room service.");
    }
    const abort = setTimeout(() => s.close(), 6500);
    transport = (owns ? privateRelay : subscribe)(
      s,
      box.topic,
      host,
      me,
      () => {
        if (!joined && !done && ws === s) {
          joined = true;
          attempts = 0;
          clearTimeout(abort);
          clearTimeout(deadline);
          if (!linked) {
            if (host) ready(key);
            else {
              knock();
              hello = setInterval(knock, 1100);
              deadline = setTimeout(
                () => fail("Room not found or already full."),
                hostKey ? 90000 : 13500,
              );
            }
          } else {
            send({ type: "pulse" });
            progress("Room connection restored.");
          }
          beat = setInterval(() => {
            if (s.readyState !== 1) return;
            transport.ping();
            if (linked) {
              if (Date.now() - lastSeen > 24000)
                return fail("Opponent disconnected.");
              send({ type: "pulse" });
            }
          }, 4000);
        }
      },
      (body) => {
        receiveChain = receiveChain
          .then(() => box.read(body))
          .then(receive)
          .catch(() => {});
      },
    );
    s.onclose = () => {
      clearTimeout(abort);
      clearInterval(hello);
      clearInterval(beat);
      if (done || s !== ws) return;
      joined = false;
      if (++attempts > 4)
        return fail("Room service unreachable. Try Direct mode.");
      progress("Reconnecting to the room…");
      retry = setTimeout(dial, 400 * 2 ** attempts);
    };
    s.onerror = () => s.close();
  }
  deadline = setTimeout(
    () => fail("Room service unavailable. Try Direct mode."),
    17000,
  );
  envelope(key)
    .then((b) => {
      box = b;
      dial();
    })
    .catch(() => fail("Online rooms require HTTPS."));
  return { send, close, reconnect: () => ws?.close(), kind: "relay" };
}
