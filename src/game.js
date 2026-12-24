import {
  weapons as kit,
  sniper,
  initial,
  equip,
  validSlot,
} from "./arsenal.js";
import {
  floorY,
  panels,
  doors,
  gates,
  exits,
  maps,
  blocked,
  cover,
  intersect,
  bounds,
  vault,
  exit,
} from "./maps.js";
export const dt = 1 / 60,
  velocity = 785,
  gravity = 9.81;
export const clamp = (a, lo, hi) => Math.min(hi, Math.max(lo, a));
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export const eye = (p) => floorY(p.x, p.z) + (p.low ? 1.04 : 1.64);
export const vec = (a, b) => ({ x: b.x - a.x, y: b.y - a.y, z: b.z - a.z });
export function clean(i = {}) {
  const axis = (k) => (Number.isFinite(i?.[k]) ? i[k] : 0);
  const out = {
    yaw: axis("yaw") % (2 * Math.PI),
    pitch: clamp(axis("pitch"), -1.47, 1.47),
    x: clamp(axis("x"), -1, 1),
    z: clamp(axis("z"), -1, 1),
  };
  for (const k of [
    "scope",
    "held",
    "fire",
    "run",
    "low",
    "reload",
    "use",
    "focus",
  ])
    out[k] = !!i?.[k];
  if (validSlot(i?.slot)) out.slot = i.slot;
  return out;
}
export function newGame(mode = "duel", robber = 0, loadout = [sniper, sniper]) {
  const g = {
    mode,
    loadout: loadout.map((slot) =>
      mode === "heist" && validSlot(slot) ? slot : sniper,
    ),
    stats: [0, 1].map(() => ({
      shots: 0,
      hits: 0,
      headshots: 0,
      extractions: 0,
      damage: 0,
    })),
    robber,
    round: 1,
    scores: [0, 0],
    time: 0,
    phase: "ready",
    timer: 3,
    events: [],
  };
  spawn(g);
  return g;
}
function spawn(g) {
  const h = g.mode === "heist";
  g.players = [0, 1].map((id) => {
    const s = (h ? g.robber === id : id === 0) ? 1 : -1;
    return {
      id,
      x: h ? 0 : s * (g.round % 2 ? 2 : -6),
      z: h ? (s === 1 ? 25 : -17) : s * 82,
      yaw: s === 1 ? 0 : Math.PI,
      pitch: 0,
      low: false,
      scope: 0,
      stamina: 100,
      hp: 100,
      ...initial(g.loadout[id]),
      cool: 0,
      reload: 0,
      speed: 0,
      steady: false,
      winded: false,
      kick: 0,
    };
  });
  Object.assign(g, {
    broken: [],
    open: [false, false],
    power: true,
    escape: exits[g.round === 1 ? 0 : 1 + Math.floor(Math.random() * 2)],
    alarmAt: 0,
    replay: null,
    loot: false,
    progress: 0,
    bullets: [],
    timer: 3,
    phase: "ready",
    reason: "",
    winner: -1,
  });
}
export function aim(p, time) {
  const a =
    (0.00145 + 0.003 * (1 - p.stamina / 100) + p.speed * 0.0016) *
    (p.low ? 0.68 : 1) *
    (p.steady ? 0.11 : 1);
  return {
    yaw: p.yaw + (p.drift || 0) + Math.sin(1.73 * time) * a,
    pitch: p.pitch + Math.cos(2.82 * time) * a * 0.64 + p.kick,
  };
}
export function move(p, i, mode, carrying, delta, g) {
  p.yaw = i.yaw;
  p.pitch = i.pitch;
  p.low = i.low;
  const sprint = i.run && i.z > 0 && !p.low && !i.scope && !p.winded;
  p.steady = i.focus && i.scope && !p.winded && !p.reload;
  p.stamina = clamp(
    p.stamina + delta * (sprint ? -16 : p.steady ? -21 : 10),
    0,
    100,
  );
  if (!p.stamina) p.winded = true;
  if (p.stamina > 23) p.winded = false;
  p.scope = i.scope && !p.reload && !p.draw ? p.scope + delta : 0;
  const speed =
    (sprint ? 6.1 : p.low ? 1.55 : i.scope ? 1.3 : 3.25) * (carrying ? 0.8 : 1);
  const f = (speed * delta) / Math.max(1, Math.hypot(i.x, i.z)),
    c = Math.cos(i.yaw),
    s = Math.sin(i.yaw);
  const [left, right, back, front] = bounds(mode, p.id);
  const x = clamp(p.x + (i.x * c + i.z * s) * f, left, right),
    z = clamp(p.z + (i.x * s - i.z * c) * f, back, front);
  const old = { x: p.x, z: p.z };
  const solids =
    g && mode === "heist"
      ? maps[mode].boxes.concat(gates(g))
      : maps[mode].boxes;
  if (!blocked(solids, x, p.z)) p.x = x;
  if (!blocked(solids, p.x, z)) p.z = z;
  p.speed = distance(p, old) / delta;
  p.walk += distance(p, old) * (p.low ? 6 : 4.4);
  p.lean += (i.x - p.lean) * Math.min(1, delta * 10);
}
function shoot(g, p, i) {
  if (g.mode === "heist") equip(p, i.slot);
  const w = kit[p.weapon];
  p.drift = (p.drift || 0) * Math.exp(-dt * 9);
  p.kick *= Math.exp(-dt * (p.weapon === sniper ? 7 : 14));
  p.cool = Math.max(0, p.cool - dt);
  if (p.draw > 0) {
    p.draw = Math.max(0, p.draw - dt);
    return;
  }
  if (p.reload > 0) {
    p.reload = Math.max(0, p.reload - dt);
    if (!p.reload) {
      const n = Math.min(p.spare, w.capacity - p.ammo);
      p.ammo += n;
      p.spare -= n;
    }
    return;
  }
  if (p.cool > 1e-6) return;
  if (i.reload && p.ammo < w.capacity && p.spare) {
    p.emptyReload = !p.ammo;
    p.reloadLength = p.reload = w.reload * (p.emptyReload ? 1.14 : 1);
    p.scope = 0;
    g.events.push({ type: "reload", id: p.id, slot: p.weapon });
    return;
  }
  if (!(i.fire || (w.auto && i.held)) || !p.ammo) return;
  const a = aim(p, g.time);
  const spread = p.scope >= w.ads ? w.spread : w.hip;
  const yaw = a.yaw + (Math.random() - 0.5) * spread,
    pitch = a.pitch + (Math.random() - 0.5) * spread;
  const v = w.velocity * Math.cos(pitch);
  const foe = g.players[1 - p.id];
  const origin = { x: p.x, y: eye(p), z: p.z };
  const shot = {
    ...origin,
    origin,
    id: p.id,
    slot: p.weapon,
    vx: Math.sin(yaw) * v,
    vy: Math.sin(pitch) * w.velocity,
    vz: -Math.cos(yaw) * v,
    life: 0,
    from: { x: foe.x, z: foe.z, yaw: foe.yaw, walk: foe.walk, low: foe.low },
  };
  g.bullets.push(shot);
  g.events.push({ type: "fire", id: p.id, slot: p.weapon, ...origin });
  g.stats[p.id].shots++;
  p.ammo--;
  p.cool = w.interval;
  const pattern = [
    [0.13, -0.22, 0.17],
    [-0.17, 0.12],
    [0.08],
    [-0.31, 0.18, 0.41, -0.19, 0.27, 0.34, -0.45],
  ][p.weapon];
  p.drift += pattern[(w.capacity - p.ammo - 1) % pattern.length] * w.recoil;
  p.firedAt = g.time;
  p.report = { x: p.x, z: p.z };
  p.kick = Math.min(0.1, p.kick + w.recoil);
}
function end(g, winner, reason) {
  g.phase = "result";
  g.timer = 4;
  g.reason = reason;
  g.winner = winner;
  if (winner >= 0) g.scores[winner]++;
}
function advance(g, b, history, latency) {
  const d = {
    x: b.vx * dt,
    y: b.vy * dt - gravity * dt * dt * 0.5,
    z: b.vz * dt,
  };
  b.vy -= gravity * dt;
  b.life += dt;
  let f = cover(g.mode, b, d, 0, g),
    zone = "";
  if (
    d.y < 0 &&
    ((g.mode === "heist" && Math.min(b.z, b.z + d.z) >= -18) ||
      Math.abs(b.z) > 64) &&
    b.y + d.y < 0
  )
    f = Math.min(f, -b.y / d.y);
  const target = g.players[1 - b.id],
    pose = history?.lookup(1 - b.id, latency?.[b.id] || 0) || target,
    top = eye(pose);
  if (target.hp > 0)
    for (const [name, y, w, h] of [
      ["Headshot", top, 0.34, 0.36],
      ["Chest", top - 0.46, 0.54, 0.56],
      [
        "Leg",
        (top + floorY(pose.x, pose.z) - 0.74) / 2,
        0.48,
        top - floorY(pose.x, pose.z) - 0.74,
      ],
    ]) {
      const t = intersect(b, d, { x: pose.x, y, z: pose.z, w, h, d: w });
      if (t < f) {
        f = t;
        zone = name;
      }
    }
  if (g.mode === "heist")
    panels.forEach((pane, j) => {
      if (g.broken.includes(j) || intersect(b, d, pane) >= f) return;
      g.broken.push(j);
      g.events.push({ type: "shatter", ...pane });
    });
  for (const k of ["x", "y", "z"]) b[k] += d[k] * Math.min(f, 1);
  if (
    !zone &&
    !b.pass &&
    distance(b, target) < 4 &&
    Math.abs(b.y - top) < 2.2
  ) {
    b.pass = true;
    g.events.push({ type: "near", id: b.id, x: b.x, z: b.z });
  }
  if (f === Infinity) return b.life < 0.55;
  g.events.push({
    type: zone ? "blood" : "dust",
    x: b.x,
    y: b.y,
    z: b.z,
    id: b.id,
  });
  if (zone) {
    const points =
      kit[b.slot].damage[zone === "Headshot" ? 0 : zone === "Chest" ? 1 : 2];
    const stat = g.stats[b.id];
    stat.hits++;
    stat.damage += Math.min(points, target.hp);
    target.hitAt = g.time;
    target.hp = Math.max(0, target.hp - points);
    if (!target.hp) {
      if (zone === "Headshot") stat.headshots++;
      const flight = b.life - dt * (1 - f);
      const meters = Math.round(distance(b, b.origin));
      stat.longest = Math.max(stat.longest || 0, meters);
      g.replay = {
        damage: points,
        id: b.id,
        slot: b.slot,
        origin: b.origin,
        from: b.from,
        impact: { x: b.x, y: b.y, z: b.z },
        flight,
        meters,
        zone,
      };
      end(g, b.id, zone + "  /  " + meters + " m");
    }
  }
  return false;
}
export function step(g, inputs, history, latency) {
  history?.record(g);
  if (g.phase === "over") return;
  g.time += dt;
  g.timer -= dt;
  if (g.phase === "ready" && g.mode === "heist")
    for (const p of g.players) {
      equip(p, inputs[p.id]?.slot);
      p.draw = 0;
    }
  if (g.phase !== "live") {
    if (g.timer <= 0) {
      if (g.phase === "ready") {
        g.phase = "live";
        g.timer = g.mode === "duel" ? 120 : 150;
      } else if (Math.max(...g.scores) >= 3) {
        g.phase = "over";
      } else {
        g.round++;
        g.robber = 1 - g.robber;
        spawn(g);
      }
    }
    return;
  }
  for (const p of g.players) {
    const i = inputs[p.id];
    move(p, i, g.mode, g.loot && p.id === g.robber, dt, g);
    if (g.mode === "heist" && i.use && !p.using) {
      doors.forEach((door, j) => {
        if (
          Math.abs(p.x - door.x) < 2.45 &&
          Math.abs(p.z - door.z) < 2.1 &&
          (!g.open[j] ||
            !g.players.some((other) => blocked([door], other.x, other.z)))
        )
          g.open[j] = !g.open[j];
      });
      if (distance(p, { x: 13, z: 0 }) < 2.55) g.power = !g.power;
    }
    p.using = i.use;
    shoot(g, p, i);
  }
  g.bullets = g.bullets.filter(
    (b) => g.phase === "live" && advance(g, b, history, latency),
  );
  if (g.phase !== "live") return;
  if (g.mode === "heist") {
    const p = g.players[g.robber],
      target = g.loot ? g.escape : vault;
    if (distance(p, target) < 2.65 && inputs[p.id].use && p.speed < 0.3) {
      g.progress += dt / (g.loot ? 1.5 : 4);
      if (g.progress >= 1) {
        if (g.loot) {
          g.stats[g.robber].extractions++;
          end(g, g.robber, "Cash extracted");
        } else {
          g.progress = 0;
          g.loot = true;
          g.alarmAt = g.time;
          g.events.push({ type: "alarm" });
        }
      }
    } else g.progress = 0;
  }
  if (g.phase === "live" && g.timer <= 0)
    end(
      g,
      g.mode === "heist" ? 1 - g.robber : -1,
      g.mode === "heist" ? "Bank secured" : "Time expired",
    );
}
