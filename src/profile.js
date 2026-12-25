export const defaults = {
  device: 0,
  speeds: [1, 1],
  fov: 68,
  quality: 1,
  cycle: true,
  zoomIndex: 1,
  reticle: 0,
  metrics: false,
  minimal: false,
  ads: [1, 1, 1, 1],
  skin: 0,
  binds: {},
  past: [],
  totals: {
    shots: 0,
    hits: 0,
    headshots: 0,
    damage: 0,
    longest: 0,
    extractions: 0,
  },
};
export function record(profile, mode, score, stats, opponent) {
  for (const k of Object.keys(profile.totals)) {
    const value = Number.isFinite(stats[k]) ? Math.max(0, stats[k]) : 0;
    if (k === "longest") profile.totals[k] = Math.max(value, profile.totals[k]);
    else profile.totals[k] += value;
  }
  profile.past.unshift({ mode, score, opponent });
  profile.past.length = Math.min(10, profile.past.length);
}
export const bindings = {
  KeyW: "Forward",
  KeyA: "Left",
  KeyS: "Back",
  KeyD: "Right",
  Space: "Aim",
  KeyF: "Fire",
  KeyR: "Reload",
  KeyC: "Crouch",
  KeyE: "Interact",
  KeyQ: "Camera",
  KeyI: "Inspect",
  KeyV: "Optical zoom",
  KeyB: "Reticle",
  ShiftLeft: "Sprint / steady",
};
export function translate(code, keys) {
  if (code === "ShiftRight") code = "ShiftLeft";
  return (
    Object.keys(bindings).find((k) => (keys[k] || k) === code) ||
    (bindings[code] ? "Unbound" : code)
  );
}
