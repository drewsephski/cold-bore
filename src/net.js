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
  let retried = false,
    peer,
    link,
    closed = false,
    timer;
  const host = !invite,
    key = "coldbore-v3-" + (invite || code());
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
    let established = false;
    progress(
      host
        ? "Friend joining. Establishing direct connection…"
        : "Connecting directly to the host…",
    );
    clearTimeout(timer);
    const drop = () => {
      if (closed || link !== channel) return;
      link = null;
      clearTimeout(timer);
      channel.close();
      if (established) {
        fail("Your opponent left the room.");
        return;
      }
      if (host) {
        progress(
          "Connection failed. This code is still valid. Your friend can try again.",
        );
      } else if (!retried) {
        retried = true;
        progress("Retrying direct connection…");
        timer = setTimeout(() => {
          if (!closed)
            handle(
              peer.connect(key, { reliable: true, serialization: "json" }),
            );
        }, 1500);
      } else
        fail(
          "Direct connection failed. Ask your friend to host or try the LAN server.",
        );
    };
    timer = setTimeout(drop, 11500);
    channel.on("open", () => {
      if (closed || link !== channel) return;
      established = true;
      clearTimeout(timer);
      open();
    });
    channel.on("data", (v) => {
      if (!closed && link === channel && v && typeof v === "object") data(v);
    });
    channel.on("close", drop);
    channel.on("error", drop);
  }
  function start() {
    if (closed) return;
    if (!window.Peer || !window.RTCPeerConnection)
      return fail("WebRTC unavailable. Open the game in a desktop browser.");
    peer = new window.Peer(host ? key : "cb-guest-" + code(), { debug: 0 });
    peer.on("open", () => {
      if (host) {
        clearTimeout(timer);
        ready(key.slice("coldbore-v3-".length));
      } else {
        progress("Looking up the room…");
        handle(peer.connect(key, { reliable: true, serialization: "json" }));
      }
    });
    peer.on("disconnected", () => {
      if (closed || link?.open || peer.destroyed) return;
      progress("Reconnecting to room service…");
      if (peer.disconnected) peer.reconnect();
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
      if (!link?.open) return;
      // Drop superseded movement snapshots under backpressure, never a shot or match result.
      if (
        link.dataChannel?.bufferedAmount > 65536 &&
        ((msg.type === "state" &&
          msg.g.phase === "live" &&
          !msg.g.events.length) ||
          (msg.type === "input" && !msg.input.fire))
      )
        return;
      link.send(msg);
    },
    close,
  };
}
