import { resort, altitude, valleyIntersection } from "./resort.js";
// Distances in meters. Static geometry is shared by rendering, AI, and collision.
export const vault = { x: 0, z: -26 },
  exit = { x: 0, z: 30 };
const roofs = [],
  bank = [];
function add(list, x, z, w, d, h, kind) {
  list.push({ x, z, w, d, h, kind });
}
for (const s of [-1, 1]) {
  const roof = (x, z, w, d, h, k) => add(roofs, s * x, s * z, w, d, h, k);
  roof(0, 64, 52, 0.6, 0.84, "parapet");
  roof(0, 91, 52, 0.6, 2.6, "wall");
  for (const x of [-25.8, 25.8]) roof(x, 77.5, 0.5, 27, 1.2, "parapet");
  roof(-12, 72, 6, 5, 3.8, "shed");
  roof(16, 82, 6, 6, 4.1, "shed");
  roof(6, 69, 3.4, 2, 1.96, "vent");
  roof(-3, 76, 4, 2, 1.08, "crate");
  roof(-19, 82, 4, 3, 2, "vent");
  roof(12, 65, 3, 0.8, 1.8, "crate");
  roof(-21, 66, 3, 1, 1.75, "crate");
  roof(2, 87, 4, 1.5, 1.95, "vent");
  roof(22, 72, 3, 3, 1.05, "crate");
  // Cover along the bank's two side aisles, clear line down the middle
  for (let z = -24; z <= 24; z += 8)
    add(bank, s * 8, z, 1.6, 1.6, 12, "column");
  for (const z of [-17, 22]) add(bank, s * 13, z, 3, 1.4, 1.85, "box");
  for (const z of [-13, 6, 17])
    add(bank, s * 4.8, z, 5.5, 1.4, 1.18, "counter");
  add(bank, s * 10, -28, 11, 2, 4.5, "wall");
  add(bank, s * 16, 0, 0.5, 68, 12, "marble");
  add(bank, s * 11, 33, 10, 1, 12, "marble");
}
add(bank, 0, -31, 32, 1, 12, "marble");
add(bank, 0, 33, 12, 1, 12, "glass");
add(bank, 0, -29, 8, 2, 6, "vault");
add(bank, 0, 0, 3.3, 2.2, 2.5, "monument");
// East and west decks give each free-for-all player their own sector.
export const wing = roofs.map((b) => ({
  ...b,
  x: b.z,
  z: -b.x,
  w: b.d,
  d: b.w,
}));
export const cross = [...roofs, ...wing];
// Distinct cover arrangements on a common set of level bounds.
const sectors = [[], [], []];
for (const side of [-1, 1]) {
  for (const [variant, x, z, w, d, h, kind] of [
    [1, -15, 66, 6, 1.4, 1.24, "crate"],
    [1, 4, 79, 2, 2, 1.1, "crate"],
    [1, 15, 72, 6, 5, 3.6, "shed"],
    [2, -5, 68, 4, 1.3, 1.7, "vent"],
    [2, 18, 76, 5, 1, 2.45, "wall"],
    [2, -14, 86, 7, 1.4, 1.26, "crate"],
  ]) {
    add(sectors[variant], x * side, z * side, w, d, h, kind);
  }
}
const sets = sectors.map((extras) => [
  [...roofs, ...extras],
  [
    ...cross,
    ...extras,
    ...extras.map((b) => ({ ...b, x: b.z, z: -b.x, w: b.d, d: b.w })),
  ],
]);
export function solids(map = 0, wings = false) {
  if (map === 3) return resort;
  return sets[map][+wings];
}
export const maps = {
  duel: { name: "Northline", boxes: roofs },
  heist: { name: "Meridian Bank", boxes: bank },
};
export function bounds(mode, side, map) {
  if (mode === "duel" && map === 3) return [-89, 89, -89, 89];
  if (mode === "heist") return [-15.3, 15.3, -29.8, 32];
  if (side === 2) return [64.75, 90.2, -25, 25];
  if (side === 3) return [-90.2, -64.75, -25, 25];
  return side === 0 ? [-25, 25, 64.75, 90.2] : [-25, 25, -90.2, -64.75];
}
export function blocked(boxes, x, z, margin = 0.36) {
  return boxes.some(
    (b) =>
      !(b.base > 2) &&
      Math.abs(b.x - x) < b.w / 2 + margin &&
      Math.abs(b.z - z) < b.d / 2 + margin,
  );
}
// Slab test on the finite segment. Return the entry fraction, or Infinity.
export function intersect(a, d, b, pad = 0) {
  let near = 0,
    far = 1;
  for (const [k, size] of [
    ["x", "w"],
    ["y", "h"],
    ["z", "d"],
  ]) {
    const base =
      k === "y" &&
      b.base === undefined &&
      Math.abs(b.x) < 30 &&
      b.kind &&
      b.z >= -35 &&
      (b.z <= -24 || b.kind === "marble")
        ? 2.4
        : 0;
    const center = k === "y" ? (b.y ?? (b.h - base) / 2) : b[k],
      r = (b[size] + base) * 0.5 + pad;
    const p = center - a[k];
    if (Math.abs(d[k]) < 1e-9) {
      if (Math.abs(p) > r) return Infinity;
      continue;
    }
    const u = (p - r) / d[k],
      v = (p + r) / d[k];
    near = Math.max(near, Math.min(u, v));
    far = Math.min(far, Math.max(u, v));
    if (near > far) return Infinity;
  }
  return near;
}
export function cover(mode, a, d, pad = 0, g) {
  let f = g?.map === 3 && !pad ? valleyIntersection(a, d) : Infinity;
  for (const b of mode === "heist" ? bank : solids(g?.map, g?.format === 2))
    f = Math.min(f, intersect(a, d, b, pad));
  if (mode === "heist" && !pad) {
    for (const b of gates(g)) f = Math.min(f, intersect(a, d, b));
    if (
      Math.min(a.z, a.z + d.z) < -18 ||
      Math.max(Math.abs(a.x), Math.abs(a.x + d.x)) > 10.45
    )
      f = Math.min(f, terrain(a, d));
  }
  return f;
}

// Broad steps to the lower vault, and two raised galleries with ramps.
export function floorY(x, z, map) {
  if (map === 3) return altitude(x, z);
  if (Math.abs(x) > 40) return 0;
  if (z < -19 && z > -40) return Math.max(-2.4, (z + 19) * 0.4);
  if (Math.abs(x) > 10.5 && Math.abs(z) < 14)
    return Math.min(2.8, (14 - Math.abs(z)) * 0.4);
  return 0;
}
export const exits = [exit, { x: -12, z: 30 }, { x: 12, z: 30 }];
export const panels = [];
for (const s of [-1, 1]) {
  for (let j = -14; j < 14; j++)
    add(bank, s * 10.5, j + 0.5, 0.28, 1, 0.86 + floorY(11, j + 0.5), "rail");
  for (const z of [-13, 6, 17])
    for (const dx of [-1.72, 1.72])
      panels.push({
        x: 4.8 * s + dx,
        y: 1.44,
        z,
        w: 0.59,
        h: 0.32,
        d: 0.059,
        kind: "screen",
      });
  for (const z of [-8, 8])
    panels.push({
      x: s * 5,
      y: 1.4,
      z: z + (s < 0 ? 1 : 0),
      w: 2.25,
      h: 2.8,
      d: 0.035,
      kind: "pane",
    });
}

// Security booth on the east gallery, two shutter controls, north wing doors.
add(bank, 13, 0, 2.15, 1.3, 4.1, "desk");
for (const s of [-1, 1]) add(bank, 14.75, s * 3, 2.5, 0.23, 5.4, "office");
export const doors = [-1, 1].map((s) => ({
  x: s * 4.85,
  z: -19,
  w: 4,
  d: 0.22,
  h: 3.4,
  kind: "door",
}));
export function gates(g) {
  return g?.mode === "heist" ? doors.filter((_, j) => !g.open?.[j]) : [];
}
export function terrain(a, d) {
  // Subsample across slope boundaries, then refine the first intersection.
  const n = Math.max(1, Math.ceil(Math.hypot(d.x, d.z) / 0.5));
  const inside = (u) => a.y + u * d.y < floorY(a.x + u * d.x, a.z + u * d.z);
  for (let j = 1; j <= n; j++)
    if (inside(j / n)) {
      let l = (j - 1) / n,
        r = j / n;
      for (let k = 0; k < 9; k++) {
        let mid = (l + r) / 2;
        if (inside(mid)) r = mid;
        else l = mid;
      }
      return r;
    }
  return Infinity;
}
