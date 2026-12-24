// Game balance values. Slots stay in the same order in the lobby, HUD and network protocol.
export const weapons = [
  {
    name: "AR-15",
    tag: "Semi-auto",
    detail: "Precise follow-up shots",
    capacity: 30,
    reserve: 90,
    reload: 1.97,
    interval: 0.15,
    draw: 0.34,
    velocity: 850,
    damage: [100, 39, 27],
    recoil: 0.023,
    spread: 0.002,
    hip: 0.037,
    fov: 36,
    scale: 0.52,
    ads: 0.16,
    rate: 1.23,
  },
  {
    name: "Pistol",
    tag: "Sidearm",
    detail: "Quick draw and reload",
    capacity: 15,
    reserve: 45,
    reload: 1.29,
    interval: 0.173,
    draw: 0.18,
    velocity: 360,
    damage: [100, 34, 22],
    recoil: 0.041,
    spread: 0.0048,
    hip: 0.031,
    fov: 48,
    scale: 0.7,
    ads: 0.11,
    rate: 1.55,
  },
  {
    name: "M-24",
    tag: "Sniper",
    detail: "8× scope · Bolt action",
    capacity: 5,
    reserve: 20,
    reload: 2.65,
    interval: 1.55,
    draw: 0.48,
    velocity: 785,
    damage: [100, 100, 65],
    recoil: 0.045,
    spread: 0.00016,
    hip: 0.021,
    fov: 9.6,
    scale: 0.145,
    ads: 0.24,
    rate: 1,
  },
  {
    name: "Draco",
    tag: "Auto",
    detail: "Hold fire for a burst",
    capacity: 30,
    reserve: 60,
    reload: 2.3,
    interval: 0.1,
    draw: 0.31,
    velocity: 630,
    damage: [90, 32, 23],
    recoil: 0.029,
    spread: 0.009,
    hip: 0.054,
    fov: 44,
    scale: 0.64,
    ads: 0.15,
    rate: 1.12,
    auto: true,
  },
];
export const sniper = 2;
export const validSlot = (n) =>
  Number.isInteger(n) && n >= 0 && n < weapons.length;
export function initial(slot) {
  const weapon = validSlot(slot) ? slot : sniper;
  return {
    weapon,
    ammo: weapons[weapon].capacity,
    spare: weapons[weapon].reserve,
    inventory: weapons.map((w) => [w.capacity, w.reserve]),
    draw: 0,
    hitAt: -10,
    walk: 0,
    lean: 0,
  };
}
export function equip(p, slot) {
  if (!validSlot(slot) || p.weapon === slot) return;
  p.inventory[p.weapon] = [p.ammo, p.spare];
  p.weapon = slot;
  [p.ammo, p.spare] = p.inventory[slot];
  p.reload = p.scope = p.cool = p.kick = 0;
  p.draw = weapons[slot].draw;
}
export function buttons(keys, toggle) {
  return {
    scope: !!(keys.Mouse2 || (keys.Space && !toggle) || keys.aimLatch),
    held: !!(keys.Mouse0 || keys.KeyF),
  };
}
export function press(keys, code, toggle) {
  if (code === "Space" && toggle && !keys.Space) keys.aimLatch = !keys.aimLatch;
  keys[code] = true;
}
