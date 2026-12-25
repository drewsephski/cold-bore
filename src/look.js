// Preserve screen travel near the reticle throughout the optical zoom.
// Mouse events are displacements, so frame time never multiplies sensitivity.
export function gain(fov, base, profile, sensitivity, zoom, ads) {
  const tan = (a) => Math.tan((a * Math.PI) / 360);
  return (
    (((profile === 1 ? 0.00108 : 0.00142) * sensitivity * tan(fov)) /
      tan(base)) *
    (1 + (ads - 1) * zoom)
  );
}
export class Look {
  reset() {
    this.last = null;
    this.credit = 72;
  }
  constructor() {
    this.reset();
  }
  turn(input, dx, dy, now, scale) {
    if (![dx, dy, now, scale].every(Number.isFinite)) return;
    const length = Math.hypot(dx, dy);
    if (!length) return;
    // Ignore a cursor warp following focus/lock. Bound bursts while preserving
    // small deltas on high polling-rate mice. Never accumulate filtered motion.
    const gap = this.last === null ? Infinity : Math.max(0, now - this.last);
    this.last = now;
    if (length > 520 || (gap > 180 && length > 128)) return;
    this.credit = Math.min(155, this.credit + gap * 13);
    const factor = Math.min(this.credit, length) / length;
    this.credit -= length * factor;
    const yaw = input.yaw + dx * factor * scale;
    input.yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    input.pitch = Math.max(
      -1.47,
      Math.min(1.47, input.pitch - dy * factor * scale),
    );
  }
}
