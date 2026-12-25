import "./build.js";
import { code } from "./src/net.js";
const rooms = new Map();
const index = (await Bun.file("docs/index.html").text()).replace(
  "<body>",
  '<body data-rooms="lan">',
);
const status = (ws, roomStatus, key) =>
  ws.send(JSON.stringify({ roomStatus, key }));
const server = Bun.serve({
  hostname: "0.0.0.0",
  port: process.env.PORT || 4173,
  fetch(req, server) {
    const file = new URL(req.url).pathname.slice(1) || "index.html";
    if (file === "rooms") {
      const origin = req.headers.get("Origin");
      if (origin && new URL(origin).host !== req.headers.get("host"))
        return new Response("Forbidden", { status: 403 });
      if (server.upgrade(req, { data: {} })) return;
      return new Response("Upgrade required", { status: 426 });
    }
    if (file === "index.html")
      return new Response(index, {
        headers: { "Content-Type": "text/html;charset=utf-8" },
      });
    if (
      ![
        "kit.glb.gz",
        "tile0.webp",
        "tile1.webp",
        "tile2.webp",
        "tile3.webp",
        "summit.webp",
        "spruce.webp",
        "steps.mp3",
        "wind.mp3",
        "ridge.webp",
        "concrete.webp",
        "game.js",
        "style.css",
        "cover.webp",
        "field.mp3",
        "zero.mp3",
      ].includes(file)
    )
      return new Response("Not found", { status: 404 });
    return new Response(Bun.file("docs/" + file));
  },
  websocket: {
    maxPayloadLength: 8192,
    idleTimeout: 600,
    message(ws, raw) {
      let msg;
      try {
        msg = JSON.parse(raw);
      } catch {
        return ws.close();
      }
      if (!msg || typeof msg !== "object") return ws.close();
      if (ws.data.key) {
        if (!ws.data.other || !msg.type || msg.roomStatus) return;
        if (ws.data.other.getBufferedAmount() < 65536) ws.data.other.send(raw);
        return;
      }
      if (msg.room === "" && rooms.size < 64) {
        let key = code();
        while (rooms.has(key)) key = code();
        rooms.set(key, ws);
        ws.data.key = key;
        status(ws, "waiting", key);
      } else {
        const host = rooms.get(msg.room);
        if (!host || host.data.other) {
          status(ws, "unavailable");
          ws.close();
          return;
        }
        ws.data = { key: msg.room, other: host };
        host.data.other = ws;
        status(ws, "connected");
        status(host, "connected");
      }
    },
    close(ws) {
      const { key, other } = ws.data;
      if (key && rooms.has(key)) {
        rooms.delete(key);
        other?.close();
      }
    },
  },
});
console.log("Cold Bore • http://localhost:" + server.port);
