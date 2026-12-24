export const alias = (s) =>
  String(s ?? "")
    .replace(/[^a-zA-Z0-9 _-]/g, "")
    .trim()
    .slice(0, 16) || "Rookie";
export function meter(send, update) {
  let ping = 0,
    sent = 0,
    count = 0;
  return {
    tick(now) {
      if (now - sent > 1400) {
        sent = now;
        send({ type: "ping", n: ++count });
      }
    },
    accept(m, now) {
      if (m.type === "ping") {
        send({ type: "pong", n: m.n });
        return true;
      }
      if (m.type !== "pong") return false;
      if (m.n === count) {
        const sample = Math.max(1, Math.min(2500, now - sent));
        ping = Math.round(ping ? ping * 0.65 + sample * 0.35 : sample);
        update(ping);
      }
      return true;
    },
  };
}
