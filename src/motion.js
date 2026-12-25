import { move, dt, clamp, distance } from "./game.js";

// Leave the host state intact. Predict only the local player's movement, then
// blend corrections and the opponent's poses between network snapshots.
export class Motion {
  constructor() {
    this.reset();
  }
  reset() {
    this.round = 0;
    this.time = -1;
    this.frames = [];
    this.previous = null;
    this.delay = 65;
    this.jitter = 0;
    this.interval = 50;
  }
  draw(g, id, input, delta, now, rtt) {
    if (g.phase !== "live" || !g.players[id].hp) {
      this.reset();
      return g;
    }
    if (g.round !== this.round) {
      this.reset();
      this.round = g.round;
    }
    if (g.time !== this.time) {
      const last = this.frames.at(-1);
      if (last) {
        const gap = now - last.t;
        const expected = clamp((g.time - this.time) * 1000, 16, 95);
        this.interval += (expected - this.interval) * 0.12;
        this.jitter +=
          (Math.min(120, Math.abs(gap - expected)) - this.jitter) * 0.18;
        const target = clamp(this.interval + 12 + 2 * this.jitter, 50, 115);
        this.delay += clamp(target - this.delay, -1, 6);
      }
      this.time = g.time;
      this.frames.push({ t: now, players: g.players });
      if (this.frames.length > 8) this.frames.shift();
    }
    const me = { ...g.players[id] };
    let ahead = clamp(
      (rtt || 50) * 0.001 + (now - this.frames.at(-1).t) / 1000,
      0,
      0.16,
    );
    while (ahead > 0) {
      move(
        me,
        input,
        g.mode,
        g.loot && g.robber === id,
        Math.min(dt, ahead),
        g,
      );
      ahead -= dt;
    }
    if (this.previous && distance(this.previous, me) < 1.3) {
      const est = { ...this.previous };
      move(
        est,
        input,
        g.mode,
        g.loot && g.robber === id,
        Math.max(0.001, delta),
        g,
      );
      for (const k of ["x", "z"])
        me[k] += (est[k] - me[k]) * Math.exp(-delta * 14);
    }
    this.previous = me;
    const renderAt = now - this.delay;
    while (this.frames.length > 2 && this.frames[1].t < renderAt)
      this.frames.shift();
    const [a, b = a] = this.frames,
      f = clamp((renderAt - a.t) / Math.max(1, b.t - a.t), 0, 1);
    const players = g.players.map((p, j) => {
      if (j === id) return me;
      const older = a.players[j],
        newer = b.players[j];
      if (older.life !== newer.life || newer.life !== p.life || p.hp === 0)
        return p;
      const foe = { ...newer };
      for (const k of ["x", "z", "walk", "pitch", "lean"])
        foe[k] = older[k] + (newer[k] - older[k]) * f;
      const dy = newer.yaw - older.yaw;
      foe.yaw = older.yaw + Math.atan2(Math.sin(dy), Math.cos(dy)) * f;
      return foe;
    });
    return { ...g, players };
  }
}

// Historical target poses for projectile collision, with a hard 180ms cap.
// Rewind changes the hit test only, never health, round state or available cover.
export class History {
  poses = [];
  record(g) {
    if (this.round !== g.round) {
      this.round = g.round;
      this.poses = [];
    }
    this.poses.push(
      g.players.map(({ x, z, low, map }) => ({ x, z, low, map })),
    );
    if (this.poses.length > 16) this.poses.shift();
  }
  lookup(id, ms) {
    return this.poses.at(
      -1 -
        Math.min(
          this.poses.length - 1,
          Math.round(clamp(ms, 0, 180) / 1000 / dt),
        ),
    )?.[id];
  }
}
