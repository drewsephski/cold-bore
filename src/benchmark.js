import { clean, newGame } from "./game.js";
import { setup } from "./rules.js";
export const presets = ["Performance", "Balanced", "High", "Cinematic"];
export function report(samples, quality, width, height) {
  if (!samples.length) return null;
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  const ms = samples.map((s) => s.ms).sort((a, b) => b - a);
  const avg = mean(ms),
    fps = 1000 / avg,
    low = 1000 / mean(ms.slice(0, Math.ceil(0.01 * ms.length)));
  const recommendation =
    fps < 43 || low < 24
      ? 0
      : fps < 55 || low < 38
        ? Math.max(0, quality - 1)
        : quality;
  return {
    fps: fps.toFixed(1),
    low: low.toFixed(1),
    ms: avg.toFixed(2),
    draws: Math.round(mean(samples.map((s) => s.calls))),
    triangles: Math.round(mean(samples.map((s) => s.triangles))),
    width,
    height,
    quality,
    recommendation,
  };
}
export class Trial {
  constructor(view) {
    this.g = newGame(
      "duel",
      0,
      undefined,
      setup(2, 1, 3, ["You", "Ridge", "Birch", "Ice"]),
    );
    this.g.phase = "live";
    this.g.timer = 90;
    this.samples = [];
    this.elapsed = 0;
    view.load("duel", 3, true);
  }
  frame(now, view) {
    if (document.hidden) {
      this.last = null;
      return;
    }
    const ms = this.last ? now - this.last : 0;
    this.last = now;
    if (ms > 0 && this.elapsed >= 2000) {
      const { calls, triangles } = view.renderer.info.render;
      this.samples.push({ ms, calls, triangles });
    }
    // Don't count a long shader compilation stall as the benchmark itself.
    this.elapsed =
      this.elapsed < 2000
        ? Math.min(2000, this.elapsed + ms)
        : this.elapsed + ms;
    const g = this.g,
      t = this.elapsed / 1000;
    // Repeatable passes through the open pass, magnified tracking and a lodge sightline.
    g.time = t;
    g.timer = 90 - t;
    const p = g.players[0],
      scope = t % 10 > 6;
    Object.assign(p, {
      z: 52 - 18 * Math.sin(t * 0.34),
      x: Math.sin(t * 0.53) * 6,
      walk: t * 9,
      speed: scope ? 0 : 2,
      scope: +scope,
      yaw: 0.28 * Math.sin(t * 0.6) * (scope ? 0.09 : 1),
      pitch: -0.06 + 0.052 * Math.sin(t * 0.45),
      draw: 0,
    });
    for (const q of g.players.slice(1)) {
      Object.assign(q, {
        x: 7 * (q.id - 2) + 3 * Math.sin(t + q.id),
        z: 8 - 11 * q.id,
        walk: t * 11,
        speed: 2.5,
        yaw: Math.PI,
        low: Math.sin(t + q.id) > 0.62,
        scope: 1,
      });
    }
    view.draw(
      g,
      0,
      clean({ yaw: p.yaw, pitch: p.pitch, scope }),
      Math.min(0.16, ms / 1000),
      false,
    );
    if (this.elapsed >= 32000) {
      const c = view.renderer.domElement;
      return report(this.samples, view.quality, c.width, c.height);
    }
  }
}
