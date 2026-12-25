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

// Movement snapshots may be discarded. Keep a tap until a host tick consumes
// its sequence number. Each player life gets a fresh sequence space.
export class Trigger {
  reset() {
    this.serial = 0;
    this.pending = null;
  }
  constructor() {
    this.reset();
  }
  packet(input, ack, now) {
    if (input.fire)
      this.pending = {
        shot: ++this.serial,
        ray: input.ray,
        until: now + 1250,
        slot: input.slot,
      };
    const p = this.pending;
    if (
      !p ||
      p.shot <= ack ||
      p.until < now ||
      p.slot !== input.slot ||
      input.camera
    ) {
      this.pending = null;
      return { ...input, fire: false };
    }
    return { ...input, shot: p.shot, fire: true, ray: p.ray };
  }
}
export function consume(player, input) {
  if (!input.fire || !Number.isSafeInteger(input.shot)) return input;
  if (input.shot <= (player.ack || 0)) return { ...input, fire: false };
  player.ack = input.shot;
  return input;
}
