// Each room has one host and up to three guest sockets. Only the clients hold the invite key.
export default {
  fetch(req, env) {
    const { pathname } = new URL(req.url);
    if (pathname === "/") return new Response("Cold Bore relay v4");
    if (
      req.headers.get("Origin") !== "https://drewsephski.github.io" ||
      !/^\/cb3-[0-9a-f]{64}\/(?:squad\/)?[hg]$/.test(pathname)
    )
      return new Response("Forbidden", { status: 403 });
    if (req.headers.get("Upgrade")?.toLowerCase() !== "websocket")
      return new Response("Upgrade required", { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(pathname.slice(0, -2))).fetch(
      req,
    );
  },
};
export class Room {
  constructor(ctx) {
    this.ctx = ctx;
    this.counts = new WeakMap();
  }
  fetch(req) {
    const tag = new URL(req.url).pathname.at(-1);
    const capacity =
      tag === "g" && new URL(req.url).pathname.endsWith("/squad/g") ? 3 : 1;
    if (this.ctx.getWebSockets(tag).length >= capacity)
      return new Response("Full", { status: 409 });
    const [client, socket] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(socket, [tag]);
    socket.serializeAttachment(tag);
    return new Response(null, { status: 101, webSocket: client });
  }
  webSocketMessage(ws, msg) {
    const now = Date.now();
    let q = this.counts.get(ws);
    if (!q || now - q.start > 1000) {
      q = { start: now, n: 0 };
      this.counts.set(ws, q);
    }
    if (typeof msg !== "string" || msg.length > 64000 || ++q.n > 70) {
      ws.close(1008, "Frame limit");
      return;
    }
    const tag = ws.deserializeAttachment();
    for (const peer of this.ctx.getWebSockets(tag === "h" ? "g" : "h"))
      if (peer.readyState === 1) peer.send(msg);
  }
  webSocketClose(ws, code, reason) {
    if (ws.readyState < 2) ws.close(1000);
  }
  webSocketError(ws) {
    ws.close(1011);
  }
}
