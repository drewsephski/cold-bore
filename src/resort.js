// Shared map coordinates for bullets, actors, navigation and the renderer.
export const DEADFALL = 3;
export function altitude(x, z) {
  const r = Math.max(Math.abs(x), Math.abs(z));
  return Math.min(3.8, Math.max(0, r - 34) * 0.19);
}
export const resort = [],
  windows = [],
  stands = [];
function feature(x, z, w, d, h, kind, base = 0) {
  const b = { x, z, w, d, h, y: altitude(x, z) + base + h * 0.5, kind, base };
  (kind === "glass" ? windows : resort).push(b);
}
for (let wing = 0; wing < 4; wing++) {
  const sign = wing % 2 ? -1 : 1;
  const add = (x, z, w, d, ...a) =>
    feature(
      ...(wing < 2 ? [x * sign, z * sign, w, d] : [z * sign, x * sign, d, w]),
      ...a,
    );
  // Timber lodge. Walk through open doorways into the observation lounge.
  for (let x = -26; x < -7; x += 4.5) {
    add(x, 59, 0.38, 0.5, 4.4, "beam");
    if (x < -9) {
      add(x + 2.25, 59, 4.14, 0.4, 0.87, "timber");
      add(x + 2.25, 59, 4.14, 0.4, 1.4, "timber", 3);
      add(x + 2.25, 59, 4.12, 0.046, 2.13, "glass", 0.87);
    }
  }
  add(-26, 66, 0.45, 14, 4.4, "timber");
  add(-17, 73, 18, 0.45, 4.4, "timber");
  add(-8, 69, 0.45, 8, 4.4, "timber");
  add(-8, 60, 0.45, 2, 4.4, "timber");
  add(-17, 66, 20, 16, 0.48, "roof", 4.4);
  add(-17, 66, 20, 16, 6.7, "hotel", 4.88);
  add(-20, 64, 4, 1, 0.98, "desk");
  add(-12, 69, 2, 1.1, 1.05, "sofa");
  // Service garage separates the plaza from a sheltered flank.
  add(26, 68, 16, 16, 0.56, "roof", 4.4);
  add(26, 76, 16, 0.58, 4.4, "wall");
  for (let x of [19, 26, 33])
    for (let z of [61, 69, 75]) add(x, z, 0.68, 0.68, 4.4, "column");
  add(27, 65, 4.7, 2, 1.37, "car");
  add(21, 69, 2, 2, 1.21, "supply");
  for (const [x, z, w, d, h, k] of [
    [-3, 67, 3, 0.9, 0.92, "supply"],
    [7, 72, 2.4, 2, 1.42, "supply"],
    [12, 58, 7, 1, 1.08, "wall"],
    [-32, 57, 3, 2, 2, "supply"],
    [-8, 25, 3, 2.2, 1.1, "rock"],
    [21, 30, 3, 2, 1.82, "rock"],
    [9, 15, 2, 2, 1.55, "rock"],
    [-33, 16, 2, 6, 2, "supply"],
    [0, 91, 52, 0.8, 2.3, "wall"],
  ])
    add(x, z, w, d, h, k);
  for (const [x, z] of [
    [-29, 64],
    [-35, 61],
    [36, 59],
    [38, 72],
    [-28, 28],
    [25, 19],
    [-35, 7],
    [14, 33],
    [-17, 33],
    [42, 48],
    [-42, 48],
    [-42, 80],
    [44, 81],
    [46, 75],
    [-47, 70],
    [-43, 55],
  ]) {
    add(x, z, 0.62, 0.62, 11, "fir");
    const b = resort.at(-1);
    stands.push([b.x, b.z]);
  }
}
export function valleyIntersection(a, d) {
  const steps = Math.ceil(Math.hypot(d.x, d.z) / 1.75) + 1;
  if (Math.min(a.y, a.y + d.y) > 3.8) return Infinity;
  for (let j = 1; j <= steps; j++) {
    const t = j / steps,
      x = a.x + d.x * t,
      z = a.z + d.z * t;
    if (a.y + d.y * t < altitude(x, z)) return t;
  }
  return Infinity;
}
// Precompute static walkable cells once. Never ray-test scenery or search
// the entire valley each tick when a destination is unreachable.
const gridSize = 179;
let grid;
export function trail(from, goal) {
  const cell = (x, z) => (Math.round(z) + 89) * gridSize + Math.round(x) + 89;
  if (!grid) {
    grid = new Uint8Array(gridSize ** 2);
    for (const { x, z, w, d, base } of resort) {
      if (base > 2) continue;
      for (let i = Math.ceil(x - w / 2 - 0.4); i <= x + w / 2 + 0.4; i++)
        for (let j = Math.ceil(z - d / 2 - 0.4); j <= z + d / 2 + 0.4; j++)
          if (Math.abs(i) <= 89 && Math.abs(j) <= 89) grid[cell(i, j)] = 1;
    }
  }
  const start = cell(from.x, from.z),
    end = cell(goal.x, goal.z),
    closed = new Set([start]);
  const pending = [
    { i: start, x: Math.round(from.x), z: Math.round(from.z), g: 0, f: 0 },
  ];
  let nearest = pending[0],
    best = Infinity;
  for (let iter = 0; iter < 1800 && pending.length; iter++) {
    let k = 0;
    for (let j = 1; j < pending.length; j++)
      if (pending[j].f < pending[k].f) k = j;
    const a = pending[k];
    pending[k] = pending.at(-1);
    pending.pop();
    const dist = Math.hypot(goal.x - a.x, goal.z - a.z);
    if (dist < best) {
      best = dist;
      nearest = a;
    }
    if (a.i === end || dist < 0.6) break;
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) {
        const x = a.x + dx,
          z = a.z + dz,
          i = cell(x, z);
        if (Math.abs(x) > 89 || Math.abs(z) > 89 || grid[i] || closed.has(i))
          continue;
        if (dx && dz && (grid[cell(a.x, z)] || grid[cell(x, a.z)])) continue;
        closed.add(i);
        const g = a.g + (dx && dz ? 1.414 : 1);
        pending.push({
          i,
          x,
          z,
          g,
          f: g + Math.hypot(x - goal.x, z - goal.z) * 1.2,
          parent: a,
        });
      }
  }
  const path = [];
  for (let a = nearest; a.parent; a = a.parent) path.push({ x: a.x, z: a.z });
  return path.reverse();
}
