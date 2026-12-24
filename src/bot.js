import { weapons, sniper } from "./arsenal.js";
import { cover, vault, exit, bounds, blocked, maps } from "./maps.js";
import { dt, eye, distance, clean, velocity, gravity, vec } from "./game.js";

// Walk a coarse grid, then skip any nodes we can reach in a straight line.
export function path(mode, from, to) {
  const [l, r, b, f] = bounds(mode, 1);
  const walk = (a, t) =>
    cover(
      mode,
      { ...a, y: 0.5 },
      { x: t.x - a.x, y: 0, z: t.z - a.z },
      0.41,
    ) === Infinity;
  if (walk(from, to)) return [to];
  const nodes = [{ x: from.x, z: from.z }],
    seen = new Set();
  for (let j = 0; j < nodes.length; j++) {
    let a = nodes[j];
    if (distance(a, to) < 3 && walk(a, to)) {
      const route = [to];
      while (a.parent) {
        route.unshift(a);
        a = a.parent;
      }
      while (route.length > 1 && walk(from, route[1])) route.shift();
      return route;
    }
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
    ]) {
      const x = Math.round(a.x) + dx,
        z = Math.round(a.z) + dz,
        key = x * 1000 + z;
      if (
        seen.has(key) ||
        x < l ||
        x > r ||
        z < b ||
        z > f ||
        blocked(maps[mode].boxes, x, z, 0.46)
      )
        continue;
      if (!walk(a, { x, z })) continue;
      nodes.push({ x, z, parent: a });
      seen.add(key);
    }
  }
  return [to];
}
export function bot(level = 1) {
  let bursts = 0,
    miss = 0;
  let route = [],
    round = 0,
    seen = 0,
    wait = 0,
    repath = 0,
    goal,
    patrol = 0,
    last,
    oldLoot;
  const reaction = [3.5, 2.25, 1.25][level];
  return (g) => {
    const [foe, p] = g.players,
      i = clean();
    if (round !== g.round) {
      bursts = 0;
      round = g.round;
      route = [];
      seen = wait = repath = 0;
      last = goal = null;
      patrol = Math.random() > 0.5 ? 0 : 2;
    }
    if (g.phase !== "live") return i;
    const h = g.mode === "heist",
      attack = h && g.robber === 1;
    const w = weapons[p.weapon];
    if (h && p.ammo === 0 && !p.spare) {
      i.slot = (p.weapon + 1) % 4;
      return i;
    }
    const start = { x: p.x, y: eye(p), z: p.z },
      target = { x: foe.x, y: eye(foe) - 0.23, z: foe.z };
    const diff = vec(start, target),
      dist = distance(p, foe);
    const canSee = cover(g.mode, start, diff) === Infinity;
    const velocityX = last ? (foe.x - last.x) / dt : 0,
      velocityZ = last ? (foe.z - last.z) / dt : 0;
    last = { x: foe.x, z: foe.z };
    i.reload = p.ammo === 0;
    wait -= dt;
    repath -= dt;
    const dest = g.loot ? exit : vault;
    if (attack && distance(p, dest) < 2.2 && (!canSee || g.progress > 0.55)) {
      i.use = true;
      return i;
    }
    if (canSee && p.cool < 0.6 && !i.reload && !p.reload && wait <= 0) {
      seen += dt;
      i.scope = true;
      i.focus = true;
      const travel = dist / w.velocity,
        lead = [0.2, 0.55, 0.91][level];
      i.yaw = Math.atan2(
        diff.x + velocityX * travel * lead,
        -diff.z - velocityZ * travel * lead,
      );
      i.pitch = Math.atan2(diff.y + (gravity * travel * travel) / 2, dist);
      const scoped = p.weapon === sniper;
      if (
        !bursts &&
        seen > reaction * (scoped ? 1 : 0.68) * (foe.scope > 1 ? 0.85 : 1)
      ) {
        bursts = scoped ? 1 : p.weapon === 3 ? 6 : 4;
        miss =
          Math.random() > [0.31, 0.61, 0.84][level]
            ? (Math.random() < 0.5 ? -1 : 1) * 0.82
            : 0;
      }
      if (bursts && !p.draw && p.cool < 0.00001) {
        i.fire = true;
        i.yaw +=
          (miss + (scoped ? 0 : (Math.random() - 0.5) * 0.48)) /
          Math.max(1, dist);
        i.pitch -= p.kick * 0.78;
        if (--bursts === 0) {
          seen = 0;
          wait = scoped ? 1.6 : 1.02;
          goal = null;
        }
      }
      return i;
    }
    seen = 0;
    bursts = 0;
    if (
      !goal ||
      distance(p, goal) < 0.75 ||
      oldLoot !== g.loot ||
      repath < -4
    ) {
      oldLoot = g.loot;
      const posts = h
        ? [
            [5, -17],
            [11, -10],
            [-5, -17],
            [-11, -6],
          ]
        : [
            [14, -73],
            [-9, -77],
            [-17, -68],
            [2, -79],
          ];
      const [x, z] = posts[patrol++ % posts.length];
      goal = attack ? dest : h && g.loot ? { x: 0, z: 27 } : { x, z };
      repath = 0;
    }
    if (repath <= 0) {
      route = path(g.mode, p, goal);
      repath = 1.3;
    }
    while (route.length > 1 && distance(p, route[0]) < 0.48) route.shift();
    const next = route[0] || goal;
    i.yaw = Math.atan2(next.x - p.x, p.z - next.z);
    i.z = distance(p, next) > 0.2 ? 1 : 0;
    i.run = h && distance(p, goal) > 6;
    if (h && wait > 0 && canSee) {
      i.yaw = Math.atan2(diff.x, -diff.z);
      i.z = 0;
      i.x = patrol % 2 ? -1 : 1;
      i.run = false;
    }
    if (!h && p.cool > 0.55) i.low = true;
    if (attack && distance(p, dest) < 2.2) {
      i.z = 0;
      i.use = true;
    }
    return i;
  };
}
