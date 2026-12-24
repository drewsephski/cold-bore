import { relay } from "./relay.js";
const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const code = () =>
  [...crypto.getRandomValues(new Uint8Array(8))]
    .map((b) => letters[b % 32])
    .join("");
export function connect(invite, ready, open, data, error, progress = () => {}) {
  if (document.body.dataset.rooms === "lan")
    return relay(
      (location.protocol === "https:" ? "wss://" : "ws://") +
        location.host +
        "/rooms",
      invite,
      ready,
      open,
      data,
      error,
    );
  let peer,
    link,
    closed = false,
    timer;
  const host = !invite,
    key = "coldbore-v1-" + (invite || code());
  function fail(message) {
    if (!closed) {
      close();
      error(message);
    }
  }
  function close() {
    closed = true;
    clearTimeout(timer);
    link?.close();
    peer?.destroy();
  }
  function handle(channel) {
    if (link || closed) {
      channel.close();
      return;
    }
    link = channel;
    progress(
      host
        ? "Friend joining. Establishing direct connection…"
        : "Connecting directly to the host…",
    );
    clearTimeout(timer);
    timer = setTimeout(
      () =>
        fail(
          "Direct connection failed. Try a different network or use the LAN server.",
        ),
      25000,
    );
    channel.on("open", () => {
      clearTimeout(timer);
      if (!closed) open();
    });
    channel.on("data", (v) => {
      if (!closed && typeof v === "object" && v) data(v);
    });
    channel.on("close", () => fail("Your opponent left the room."));
    channel.on("error", () => fail("Connection lost. Try hosting a new room."));
  }
  function start() {
    if (closed) return;
    if (!window.Peer || !window.RTCPeerConnection)
      return fail("WebRTC unavailable. Open the game in a desktop browser.");
    peer = new window.Peer(host ? key : "cb-guest-" + code(), { debug: 0 });
    peer.on("open", () => {
      if (host) {
        clearTimeout(timer);
        ready(key.slice("coldbore-v1-".length));
      } else {
        progress("Looking up the room…");
        handle(peer.connect(key, { reliable: true, serialization: "json" }));
      }
    });
    peer.on("connection", (c) => (host ? handle(c) : c.close()));
    peer.on("error", (e) => {
      if (!link?.open && !closed)
        fail(
          e.type === "peer-unavailable"
            ? "Room not found. Check your code."
            : "Room service unavailable. Try again on another network.",
        );
    });
  }
  timer = setTimeout(
    () =>
      fail(
        "Connection timed out. Check your network or ask your friend to host.",
      ),
    20000,
  );
  if (window.Peer) queueMicrotask(start);
  else {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js";
    script.onload = start;
    script.onerror = () =>
      fail(
        "Online play requires a connection to PeerJS. Bot matches work offline.",
      );
    document.head.append(script);
  }
  return {
    send(msg) {
      if (link?.open) link.send(msg);
    },
    close,
  };
}
