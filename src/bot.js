import { trail } from "./resort.js";
import { weapons, sniper } from "./arsenal.js";
import {
  cover,
  doors,
  vault,
  exit,
  floorY,
  bounds,
  blocked,
  maps,
  solids,
} from "./maps.js";
import { dt, eye, distance, clean, velocity, gravity, vec } from "./game.js";

// Walk a coarse grid, then skip any nodes we can reach in a straight line.
export function path(mode, from, to, g) {
  const [l, r, b, f] = bounds(mode, 1, g?.map);
  const walk = (a, t) =>
    cover(
      mode,
      { ...a, y: (g?.map === 3 ? floorY(a.x, a.z, 3) : 0) + 0.5 },
      {
        x: t.x - a.x,
        y: g?.map === 3 ? floorY(t.x, t.z, 3) - floorY(a.x, a.z, 3) : 0,
        z: t.z - a.z,
      },
      0.41,
      g,
    ) === Infinity;
  if (walk(from, to)) return [to];
  if (g?.map === 3) {
    const route = trail(from, to);
    while (route.length > 1 && walk(from, route[1])) route.shift();
    return route;
  }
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
        blocked(mode === "duel" ? solids(g?.map) : maps[mode].boxes, x, z, 0.46)
      )
        continue;
      if (!walk(a, { x, z })) continue;
      nodes.push({ x, z, parent: a });
      seen.add(key);
    }
  }
  return [to];
}
export const personalities = ["Ghost", "Reaper", "Sentinel", "Wildcard"];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const turn = (heading, target, speed) =>
  heading + Math.max(-speed, Math.min(speed, wrap(target - heading)));
const bearing = (p, q) => Math.atan2(q.x - p.x, p.z - q.z);
export function senses(g, p, foe) {
  const dist = distance(p, foe);
  const a = { x: p.x, y: eye(p), z: p.z };
  const dir = vec(a, { x: foe.x, y: eye(foe) - 0.13, z: foe.z });
  const clear = cover(g.mode, a, dir, 0, g) === Infinity;
  const angle = Math.abs(wrap(bearing(p, foe) - p.yaw));
  const seeing =
    clear &&
    angle < (p.scope > 0.45 ? 0.71 : 1.22) &&
    (g.mode !== "heist" || g.power || dist < 29 || g.time - foe.firedAt < 0.34);
  const hearing =
    g.time - foe.firedAt < 0.35
      ? "shot"
      : foe.speed > 1 &&
          !foe.low &&
          dist < (foe.speed > 4 ? 16 : 7) * (clear ? 1 : 0.55)
        ? "steps"
        : null;
  return { seeing, hearing };
}
export function bot(level = 1, personality = 3) {
  let round = 0,
    style,
    goal,
    route = [],
    plan = 0,
    contact = null,
    follow = 0,
    aimTime = 0,
    lose = 0,
    evade = 0,
    delay = 0,
    oldLoot,
    oldHp,
    burst = 0,
    error = 0,
    scan = 0,
    side,
    hitReport;
  const react = [2.7, 1.52, 0.87][level];
  return (g) => {
    const [foe, p] = g.players,
      i = clean(p);
    i.x = i.z = 0;
    i.use =
      i.low =
      i.reload =
      i.scope =
      i.focus =
      i.run =
      i.held =
      i.fire =
        false;
    const h = g.mode === "heist",
      attack = h && g.robber === 1;
    i.slot = undefined;
    if (round !== g.round) {
      round = g.round;
      style = personality === 3 ? Math.floor(Math.random() * 3) : personality;
      goal = contact = null;
      route = [];
      plan = follow = aimTime = lose = evade = delay = burst = scan = 0;
      hitReport = -1;
      oldHp = 100;
      oldLoot = false;
      side = Math.random() < 0.5 ? -1 : 1;
    }
    if (g.phase !== "live") return i;
    const target = g.loot ? g.escape || exit : vault;
    const { seeing, hearing } = senses(g, p, foe);
    const w = weapons[p.weapon],
      dist = distance(p, foe);
    if (g.loot !== oldLoot) {
      oldLoot = g.loot;
      goal = null;
      contact = null;
      plan = 0;
    }
    plan -= dt;
    delay -= dt;
    evade -= dt;
    follow -= dt;
    scan -= dt;
    if (seeing) {
      const prev = contact;
      contact = { x: foe.x, z: foe.z, at: g.time };
      if (prev && g.time - prev.at < 0.04) {
        contact.vx = (foe.x - prev.x) / dt;
        contact.vz = (foe.z - prev.z) / dt;
      }
      follow = 3.2;
      lose = 0;
    } else {
      if (hearing && (hearing !== "shot" || hitReport !== foe.firedAt)) {
        const source = hearing === "shot" ? foe.report : foe;
        if (source) {
          contact = {
            x: source.x + (Math.random() - 0.5) * 3,
            z: source.z + (Math.random() - 0.5) * 3,
            at: -1,
          };
          if (hearing === "shot") hitReport = foe.firedAt;
          follow = 2.8;
          goal = null;
        }
      }
      lose += dt;
      if (lose > 0.21) {
        aimTime = 0;
        burst = 0;
      }
    }
    if (oldHp !== p.hp) {
      oldHp = p.hp;
      evade = style === 1 ? 0.46 : 1.32;
      side *= -1;
      goal = null;
    }
    if (
      h &&
      !p.draw &&
      ((!p.ammo && !p.spare) ||
        (seeing && !p.ammo && dist < 11 && p.weapon !== 1 && p.inventory[1][0]))
    ) {
      const fallback = [1, 0, 3, 2].find(
        (n) => n !== p.weapon && p.inventory[n].some(Boolean),
      );
      if (fallback !== undefined) {
        i.slot = fallback;
        return i;
      }
    }
    i.reload =
      !!p.spare &&
      (!p.ammo || (!seeing && lose > 2 && p.ammo < w.capacity * 0.24));
    if (attack && distance(p, target) < 2.38 && (!seeing || g.progress > 0.5)) {
      i.use = true;
      return i;
    }
    if (
      seeing &&
      evade <= 0 &&
      !p.reload &&
      !i.reload &&
      !p.draw &&
      delay <= 0
    ) {
      const flight = dist / w.velocity,
        lead = [0.2, 0.54, 0.86][level];
      const yaw = Math.atan2(
        foe.x - p.x + (contact.vx || 0) * flight * lead,
        p.z - foe.z - (contact.vz || 0) * flight * lead,
      );
      const pitch = Math.atan2(
        eye(foe) - eye(p) - 0.235 + gravity * flight ** 2 * 0.5,
        dist,
      );
      i.yaw = turn(p.yaw, yaw, dt * (2.2 + level));
      i.pitch = turn(p.pitch, pitch, dt * 1.6);
      i.scope = i.focus = true;
      if (Math.abs(wrap(i.yaw - yaw)) < 0.09) aimTime += dt;
      if (
        !burst &&
        aimTime >
          react * (p.weapon === sniper ? 1 : 0.69) * (style === 1 ? 0.85 : 1)
      ) {
        burst = p.weapon === sniper ? 1 : p.weapon === 3 ? 5 : 3;
        error = (Math.random() - 0.5) * [1.9, 1, 0.61][level];
      }
      if (burst && p.cool < 0.0001) {
        i.fire = true;
        i.yaw += error / Math.max(1, dist);
        i.pitch -= p.kick * 0.77;
        if (--burst === 0) {
          aimTime = 0;
          delay = style === 1 ? 0.42 : 0.95;
          if (style === 0 || p.weapon === sniper) {
            evade = 1.35;
            side *= -1;
            goal = null;
          }
        }
      }
      return i;
    }
    if (
      h &&
      doors.some(
        (b, j) =>
          !g.open[j] && Math.abs(p.x - b.x) < 2.4 && Math.abs(p.z - b.z) < 1.8,
      )
    )
      i.use = true;
    if (seeing && (evade > 0 || p.reload || delay > 0)) {
      i.yaw = turn(p.yaw, bearing(p, foe), 0.09);
      i.x = side;
      i.low = !h || p.hp < 40;
      return i;
    }
    if (!goal || distance(p, goal) < 0.7 || plan < 0) {
      if (!h) {
        const points =
          g.map === 3
            ? [
                [3, -61],
                [14, -69],
                [19, -62],
                [-12, -55],
                [3, -38],
                [-5, -26],
              ]
            : style === 2
              ? [
                  [3, -78],
                  [-7, -80],
                  [10, -84],
                ]
              : [
                  [14, -73],
                  [-9, -77],
                  [-17, -68],
                  [2, -79],
                  [8, -66],
                ];
        const [x, z] = points[Math.floor(Math.random() * points.length)];
        goal = { x, z };
      } else if (attack) goal = target;
      else if (g.loot) goal = { x: target.x, z: target.z - 2 };
      else if (contact && follow > 0 && style !== 2) goal = contact;
      else {
        side *= -1;
        goal = {
          x: side * (style === 2 ? 5 : 11.8),
          z: style === 2 ? -17 : style === 0 ? -5 : 9,
        };
      }
      route = path(g.mode, p, goal, g);
      plan = attack ? 4.2 : 2.8 + Math.random() * 2;
      scan = 0.25;
    }
    while (route.length > 1 && distance(p, route[0]) < 0.55) route.shift();
    const next = route[0] || goal;
    const heading = bearing(p, next);
    const look =
      follow > 0 && contact
        ? bearing(p, contact)
        : !h
          ? Math.PI + Math.sin(g.time * 0.88) * 0.34
          : !attack && style === 2
            ? Math.PI + Math.sin(g.time) * 0.6
            : heading;
    i.yaw = turn(p.yaw, look, dt * 3.5);
    i.pitch = turn(p.pitch, 0, 0.027);
    if (distance(p, next) > 0.28 && scan <= 0) {
      i.z = Math.cos(heading - i.yaw);
      i.x = Math.sin(heading - i.yaw);
      i.run = h && (attack || style === 1 || g.loot) && distance(p, goal) > 4;
    }
    if (attack && distance(p, target) < 2.35) {
      i.x = i.z = 0;
      i.use = true;
    }
    return i;
  };
}
