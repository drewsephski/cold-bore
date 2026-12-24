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
  }
  draw(g, id, input, delta, now, rtt) {
    if (g.phase !== "live") {
      this.reset();
      return g;
    }
    if (g.round !== this.round) {
      this.reset();
      this.round = g.round;
    }
    if (g.time !== this.time) {
      this.time = g.time;
      this.frames.push({ t: now, p: g.players[1 - id] });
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
    const renderAt = now - 65;
    while (this.frames.length > 2 && this.frames[1].t < renderAt)
      this.frames.shift();
    const [a, b = a] = this.frames,
      f = clamp((renderAt - a.t) / Math.max(1, b.t - a.t), 0, 1);
    const foe = { ...b.p };
    for (const k of ["x", "z", "walk", "pitch", "lean"])
      foe[k] = a.p[k] + (b.p[k] - a.p[k]) * f;
    const dy = b.p.yaw - a.p.yaw;
    foe.yaw = a.p.yaw + Math.atan2(Math.sin(dy), Math.cos(dy)) * f;
    return { ...g, players: id ? [foe, me] : [me, foe] };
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
    this.poses.push(g.players.map(({ x, z, low }) => ({ x, z, low })));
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
