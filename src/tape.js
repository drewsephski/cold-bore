// Each client saves short synchronized poses, independently of network traffic.
// A replay starts with the seconds leading into the shot.
import { clamp } from "./game.js";
export class Tape {
  frames = [];
  capture(g) {
    if (g.round !== this.round || g.time < this.end) {
      this.frames = [];
      this.round = g.round;
      this.end = -1;
    }
    if (g.phase !== "live" || g.time - this.end < 0.048) return;
    this.frames.push({ at: g.time, players: g.players.map((p) => ({ ...p })) });
    this.end = g.time;
    if (this.frames.length > 46) this.frames.shift();
  }
  sample(g, u) {
    if (!this.frames.length) return null;
    const t = this.end - g.replay.flight - 1.55 * (1 - u);
    let j = this.frames.findIndex((f) => f.at >= t);
    if (j === -1) j = this.frames.length - 1;
    const b = this.frames[j],
      a = this.frames[Math.max(0, j - 1)];
    const f = clamp((t - a.at) / Math.max(0.001, b.at - a.at), 0, 1);
    return a.players.map((p, id) => {
      let q = b.players[id],
        v = { ...p };
      for (const k of ["x", "z", "walk", "pitch", "kick", "lean", "speed"])
        v[k] += f * (q[k] - p[k]);
      const turn = q.yaw - p.yaw;
      v.yaw += f * Math.atan2(Math.sin(turn), Math.cos(turn));
      return v;
    });
  }
}
