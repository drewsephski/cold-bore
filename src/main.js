import { Trigger, consume } from "./protocol.js";
import { magnifications, reticles } from "./optics.js";
import { preload } from "./fieldkit.js";
const homeButtons = document.querySelectorAll("#home button,#career,#locker");
homeButtons.forEach((b) => (b.disabled = true));
const ready = Promise.race([
  preload(),
  new Promise((_, fail) =>
    setTimeout(() => fail(Error("Asset timeout")), 14000),
  ),
])
  .then(() => (document.body.dataset.kit = "full"))
  .catch((e) => {
    console.warn(e);
    document.body.dataset.kit = "basic";
    notice("Using lightweight models");
  })
  .finally(() =>
    homeButtons.forEach((b) => (b.disabled = !!game || !!channel)),
  );
const taps = new Trigger();
import { party, voted } from "./party.js";
import {
  formats,
  validMap,
  mapsList,
  rules,
  limit,
  minimum,
  rivalScore,
  winner,
  setup,
  valid,
} from "./rules.js";
import { Look, gain } from "./look.js";
const look = new Look();
import { Armory } from "./armory.js";
let armory,
  preview = false;
import { defaults, record, bindings, translate } from "./profile.js";
let prefs = structuredClone(defaults),
  style = 3,
  binding,
  bankFX,
  filter,
  breathAt = 0,
  foeStep = 0;
import { History, Motion } from "./motion.js";
import { alias, meter } from "./protocol.js";
import { rooms } from "./rooms.js";
import { endpoint } from "./endpoint.js";
let callsign = "Rookie",
  rival = "Opponent",
  ping = 0,
  gauge,
  direct = false,
  historyBuffer,
  prediction = new Motion();
const useRelay = () => endpoint && document.body.dataset.rooms !== "lan";
import { weapons, buttons, press, validSlot, sniper } from "./arsenal.js";
import { chooser, choose } from "./loadout.js";
let again = false,
  peerAgain = false,
  lastContact = 0,
  stalled = false;
let chosen = 0,
  otherWeapon = 0,
  toggle = true,
  replays = true,
  skip = false,
  active = 0;
import { dt, clamp, clean, newGame, step } from "./game.js";
import { View } from "./view.js";
import { bot, personalities } from "./bot.js";
import { connect } from "./net.js";
const $ = (s) => document.getElementById(s),
  ui = $("ui"),
  panel = $("panel"),
  canvas = $("world");
let view,
  game,
  ai,
  paused = false,
  channel,
  id = 0,
  keys = {},
  input = clean(),
  opponent = clean(),
  lastRound = 0,
  finished = false;
let mode = "duel",
  role = 0,
  level = 1,
  hostReady = false,
  guestReady = false,
  freeMouse = false;
let mute = false,
  sense = 1,
  volume = 0.65,
  wins = 0,
  losses = 0;
let ctx,
  samples,
  noticeTimer,
  acc = 0,
  previous = 0,
  lastSent = 0,
  lastStep = 0,
  onlineTimeout = 0;
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem("cb3") || "{}"));
  ({
    mute,
    sense,
    volume,
    wins,
    losses,
    chosen,
    toggle,
    replays,
    callsign = "Rookie",
  } = {
    mute,
    sense,
    volume,
    wins,
    losses,
    chosen,
    toggle,
    replays,
    ...JSON.parse(localStorage.getItem("cb1") || "{}"),
  });
} catch {}
if (!validSlot(chosen)) chosen = 0;
prefs.optics ??= [prefs.ads.slice(), [1, 1, 1, 1]];
prefs.ads = prefs.optics[prefs.device];
prefs.speeds[prefs.device] = sense;
function device(index) {
  prefs.device = index;
  sense = prefs.speeds[index];
  prefs.ads = prefs.optics[index];
  look.reset();
}
function display(operator = false) {
  if (innerWidth < 960 || !document.body.dataset.kit) return;
  try {
    armory ??= new Armory($("preview"));
    partySize = 1;
    $("showcase").classList.toggle("portrait", operator);
    preview = operator ? "operator" : "weapon";
    $("showcase").hidden = false;
    $("caption").textContent = operator
      ? "Operator  /  " + alias(callsign)
      : weapons[chosen].name + "   /   " + weapons[chosen].tag;
  } catch {
    $("showcase").hidden = true;
  }
}
function pick() {
  if ($("loadout")) display();
  choose(chosen, (n) => {
    chosen = n;
    display();
    save();
  });
}
function save() {
  try {
    localStorage.setItem("cb3", JSON.stringify(prefs));
    localStorage.setItem(
      "cb1",
      JSON.stringify({
        mute,
        sense,
        volume,
        wins,
        callsign,
        losses,
        chosen,
        toggle,
        replays,
      }),
    );
  } catch {}
}
function soundIcon() {
  $("audio").innerHTML =
    '<svg><use href="#' + (mute ? "muted" : "sound") + '"/></svg>';
}
let wind, crunch, ambience, windVolume;
function outdoor(active) {
  if (!ctx || !wind) return;
  if (!ambience) {
    ambience = ctx.createBufferSource();
    ambience.buffer = wind;
    ambience.loop = true;
    windVolume = ctx.createGain();
    windVolume.gain.value = 0;
    ambience.connect(windVolume).connect(filter);
    ambience.start();
  }
  const desired = active && !mute && !document.hidden ? volume * 0.28 : 0;
  if (desired !== windVolume.target) {
    windVolume.target = desired;
    windVolume.gain.setTargetAtTime(desired, ctx.currentTime, 0.27);
  }
}
document.addEventListener("visibilitychange", () => outdoor(false));
function surface(p) {
  if (game.map !== 3) return mode === "heist" ? "marble" : "stone";
  const x = Math.abs(p.x),
    z = Math.abs(p.z);
  if (x >= 1.8 && x < 12 && z < 1.85 && p.x > 0) return "wood";
  const front = z > x,
    s = Math.sign(front ? p.z : p.x),
    a = (front ? p.x : p.z) * s,
    b = Math.max(x, z);
  if (a < -8 && a > -26 && b > 59 && b < 73) return "wood";
  if (a > 18 && a < 34 && b > 60 && b < 76) return "stone";
  return "snow";
}
function footfall(p, gain, pan) {
  const mat = surface(p);
  const rate = 0.88 + Math.random() * 0.2;
  if (mat === "snow" && crunch) {
    play(
      Math.random() < 0.5 ? 1.48 : 2.09,
      0.31,
      gain * 0.61,
      rate,
      0,
      pan,
      crunch,
    );
    play(5.21, 0.24, gain * 0.36, rate * 0.73, 0, pan);
  } else {
    play(
      5.2,
      0.37,
      gain,
      rate * (mat === "wood" ? 0.69 : mat === "marble" ? 1.17 : 1),
      0,
      pan,
    );
    if (mat === "wood" || mat === "marble")
      play(5.21, 0.36, gain * 0.23, 0.76, 0.075, -pan);
  }
}
function wake() {
  if (!window.AudioContext) return;
  if (!ctx) {
    ctx = new AudioContext();
    filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 19500;
    filter.connect(ctx.destination);
    const effectFile = (url) =>
      fetch(url)
        .then((r) => r.arrayBuffer())
        .then((buf) => ctx.decodeAudioData(buf));
    effectFile("wind.mp3")
      .then((x) => (wind = x))
      .catch(() => {});
    effectFile("steps.mp3")
      .then((x) => (crunch = x))
      .catch(() => {});
    fetch("zero.mp3")
      .then((r) => r.arrayBuffer())
      .then((b) => ctx.decodeAudioData(b))
      .then((v) => (bankFX = v))
      .catch(() => notice("Extra effects unavailable"));
    fetch("field.mp3")
      .then((r) => r.arrayBuffer())
      .then((b) => ctx.decodeAudioData(b))
      .then((v) => (samples = v))
      .catch(() => notice("Audio could not load."));
  }
  if (ctx.state === "suspended") ctx.resume();
}
function play(
  offset,
  duration,
  level = 1,
  rate = 1,
  delay = 0,
  pan = 0,
  bank = samples,
) {
  if (!bank || mute) return;
  const src = ctx.createBufferSource(),
    amp = ctx.createGain();
  src.buffer = bank;
  src.playbackRate.value = rate;
  amp.gain.value = volume * level;
  const stereo = ctx.createStereoPanner();
  stereo.pan.value = clamp(pan, -1, 1);
  src.connect(amp).connect(stereo).connect(filter);
  src.start(ctx.currentTime + delay, offset, duration);
}
function spatial(e) {
  const p = game.players[id],
    x = e.x - p.x,
    z = e.z - p.z,
    d = Math.hypot(x, z);
  return [
    Math.min(1, 12 / (1 + d * 0.6)),
    Math.sin(Math.atan2(x, -z) - input.yaw),
  ];
}
function fx(j, volume, pan = 0, delay = 0, rate = 1) {
  if (bankFX)
    play(
      j * 2,
      [1, 0.57, 1.94, 0.83, 1.02, 1.15, 1.56, 1.96, 1.97][j],
      volume,
      rate,
      delay,
      pan,
      bankFX,
    );
}
function effects(events) {
  for (const e of events) {
    view.effect(e, id);
    const own = e.id === id;
    const [gain, pan] = Number.isFinite(e.x) ? spatial(e) : [1, 0];
    if (e.type === "fire") {
      if (game.map === 3 && bankFX) {
        const indoors = surface(game.players[e.id]) !== "snow";
        fx(
          e.slot,
          (own ? 1 : gain) * (indoors ? 0.32 : 0.14),
          -pan,
          indoors ? 0.052 : 0.41,
          0.66,
        );
        if (!indoors)
          fx(e.slot, (own ? 1 : gain) * 0.079, pan * 0.67, 0.76, 0.6);
      }
      const level = (own ? 1 : gain * 0.79) * (e.slot === 3 ? 0.85 : 1.52);
      if (bankFX) {
        fx(e.slot, level, own ? 0 : pan);
        fx(
          e.slot,
          level * (mode === "heist" ? 0.26 : 0.11),
          -pan * 0.55,
          mode === "heist" ? 0.082 : 0.26,
          0.82,
        );
        if (own) fx(4, 0.38, 0.64, e.slot === sniper ? 0.93 : 0.35);
      } else play(0.175, 0.6, level, weapons[e.slot].rate);
      if (own && e.slot === sniper) play(4.21, 0.61, 1.3, 1, 0.63);
    }
    if (e.type === "reload" && own) {
      play(4.15, 0.75, 1.4, 0.84);
      play(4.15, 0.7, 1.4, 0.93, weapons[e.slot].reload * 0.73);
    }
    if (e.type === "shatter") fx(6, gain, pan);
    if (e.type === "near" && !own) fx(5, 1, pan);
    if (e.type === "blood" && e.victim === id && filter) {
      const t = ctx.currentTime;
      filter.frequency.cancelScheduledValues(t);
      filter.frequency.setValueAtTime(1050, t);
      filter.frequency.exponentialRampToValueAtTime(19500, t + 0.75);
    }
    if (e.type === "alarm") {
      notice("Vault breached   /   Cash in transit");
      fx(8, 0.67);
    }
  }
}
function notice(s) {
  $("notice").textContent = s;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => ($("notice").textContent = ""), 3400);
}
function menu(title, body, back = home, tag = "Cold Bore") {
  $("showcase").hidden = true;
  preview = false;
  binding = null;
  $("locker").disabled = $("career").disabled =
    !!game || !!channel || !document.body.dataset.kit;
  $("settingsBtn").disabled = !!(finished || (channel && !game));
  $("help").disabled = !!(channel && !game);
  ui.hidden = false;
  ui.classList.toggle("ingame", !!game);
  $("home").hidden = true;
  panel.hidden = false;
  panel.innerHTML =
    '<div class="eyebrow">' +
    tag +
    "</div><h2>" +
    title +
    "</h2>" +
    body +
    (back ? '<button class="back" id="back">← Back</button>' : "");
  if (back) $("back").onclick = back;
  panel.scrollTop = 0;
}
function home() {
  channel?.close();
  channel = null;
  matchOptions = null;
  preview = false;
  $("showcase").hidden = true;
  binding = null;
  $("locker").disabled = $("career").disabled = !document.body.dataset.kit;
  game = null;
  finished = false;
  paused = false;
  id = 0;
  document.exitPointerLock?.();
  ui.hidden = false;
  $("settingsBtn").disabled = $("help").disabled = false;
  ui.className = "";
  panel.hidden = true;
  $("home").hidden = false;
  if (document.body.dataset.kit)
    homeButtons.forEach((b) => (b.disabled = false));
  if (document.body.dataset.kit) display(true);
  $("record").textContent =
    wins + losses ? wins + " W   /   " + losses + " L" : "";
  if (location.hash)
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
}
const action = (label, name = "go", type = "act") =>
  '<button class="' + type + '" id="' + name + '">' + label + "</button>";
import { select, sections } from "./controls.js";
import { Trial, presets } from "./benchmark.js";
let trial,
  partySize = 1;
function runTrial() {
  if (game || channel || trial) return;
  mode = "duel";
  if (!prepare()) return;
  trial = new Trial(view);
  ui.hidden = true;
  $("timer").hidden = false;
}
function endTrial(result) {
  trial = null;
  $("timer").hidden = true;
  if (!result) return settings();
  const {
    fps,
    low,
    ms,
    draws,
    triangles,
    width,
    height,
    quality,
    recommendation,
  } = result;
  menu(
    "Benchmark",
    [
      ["Average", fps + " fps"],
      ["1% low", low + " fps"],
      ["Frame time", ms + " ms"],
      ["Draw calls / frame", draws],
      ["Triangles / frame", triangles.toLocaleString()],
      ["Final resolution", width + " × " + height],
      ["Recommended", presets[recommendation]],
    ]
      .map(
        ([label, value]) =>
          '<div class="row">' + label + "<kbd>" + value + "</kbd></div>",
      )
      .join("") +
      action("Use " + presets[recommendation], "applyPreset") +
      action("Run again", "retry", "alt"),
    () => settings(),
    "Deadfall   /   4 players   /   " +
      (prefs.quality === 4 ? "Auto · " : "") +
      presets[quality],
  );
  $("applyPreset").onclick = () => {
    prefs.quality = recommendation;
    save();
    view.configure(prefs);
    settings();
  };
  $("retry").onclick = runTrial;
}
document.addEventListener("visibilitychange", () => {
  if (trial) trial.last = null;
});
let selection = { format: 0, rule: 0, map: 3 },
  matchOptions,
  remote = [],
  expiry = [],
  latencies = [],
  lastLife = 0;
const group = () => channel?.kind === "party";
function playlist(multi) {
  return (
    (multi ? select("format", "Players", formats, selection.format) : "") +
    select("rules", "Rules", rules, selection.rule) +
    select("stage", "Arena", mapsList, selection.map)
  );
}
function bindPlaylist() {
  for (const [key, node] of [
    ["format", "format"],
    ["rule", "rules"],
    ["map", "stage"],
  ])
    if ($(node))
      $(node).onchange = (e) => (selection[key] = e.target.selectedIndex);
}
function practice() {
  mode = "duel";
  if (!prepare()) return;
  id = 0;
  matchOptions = setup(0, 1, selection.map, ["You", "Target"]);
  begin();
  game.range = true;
  game.goal = Infinity;
  game.phase = "live";
  game.timer = 600;
  game.players[1].x = 2;
  game.players[1].z = -68;
  lock();
}
function leavePractice() {
  game = null;
  matchOptions = null;
  paused = false;
  id = 0;
  keys = {};
  document.exitPointerLock?.();
  if (group()) channel.refresh();
  else home();
}
function squad(key) {
  mode = "duel";
  gauge = null;
  matchOptions = null;
  ping = 0;
  menu("Connecting", "<p>Opening encrypted room…</p>");
  channel = party(
    key,
    callsign,
    { ...selection },
    {
      reset() {
        game = null;
        finished = false;
        paused = false;
        keys = {};
        document.exitPointerLock?.();
      },
      error(reason) {
        home();
        menu(
          "Room closed",
          '<p id="connectionIssue"></p>' + action("Private match"),
        );
        $("connectionIssue").textContent = reason;
        $("go").onclick = () => online();
      },
      lobby({ seats, settings, id: seat, key, host }) {
        if (game?.range) return;
        id = seat;
        const own = seats[id],
          full = limit(settings.format),
          need = minimum(settings.format) - seats.length;
        if (!$("roster") || ui.hidden || finished) {
          menu(
            "Match lobby",
            '<p id="roomDesc"></p><div id="roster"></div>' +
              select(
                "vote",
                "Map vote",
                ["Host choice", ...mapsList],
                own.vote === null ? 0 : own.vote + 1,
              ) +
              '<div class="share"><input id="invite" type="text" aria-label="Invite code" readonly><button class="alt" id="share">Copy invite link</button></div><p id="roomTip"></p>' +
              action("Ready up") +
              action("Warm up in range", "warmup", "alt"),
            home,
            "PRIVATE ROOM   /   " + formats[settings.format],
          );
          $("warmup").onclick = practice;
          $("invite").value = key;
          $("share").onclick = async () => {
            const base =
              location.protocol === "file:"
                ? "https://drewsephski.github.io/cold-bore/"
                : location.href.split("#")[0];
            try {
              await navigator.clipboard.writeText(base + "#" + key);
              notice("Invite link copied");
            } catch {
              $("invite").select();
              notice("Copy the selected code");
            }
          };
          $("vote").onchange = (e) =>
            channel.vote(
              e.target.selectedIndex ? e.target.selectedIndex - 1 : null,
            );
          $("go").onclick = () => {
            wake();
            channel.ready();
          };
        }
        if (!preview) display(true);
        partySize = seats.length;
        if (preview)
          $("caption").textContent = seats
            .map((p) => alias(p.name))
            .join("    /    ");
        for (const [n, b] of $("vote").options.entries())
          b.dataset.votes = String(
            seats.filter((p) => p.vote === (n ? n - 1 : null)).length || "",
          );
        $("roomDesc").textContent =
          rules[settings.rule] +
          "   /   " +
          mapsList[voted(seats, settings.map)];
        $("roster").replaceChildren();
        for (let j = 0; j < full; j++) {
          const item = document.createElement("div"),
            label = document.createElement("span"),
            status = document.createElement("kbd"),
            player = seats[j];
          item.className = "row seat" + (player?.ready ? " ready" : "");
          label.textContent =
            (settings.format === 1
              ? j % 2
                ? "Bravo  ·  "
                : "Alpha  ·  "
              : "0" + (j + 1) + "   ") +
            (player
              ? alias(player.name) + (j === seat ? " (you)" : "")
              : "Open seat");
          status.textContent = player
            ? player.ready
              ? "READY"
              : j === 0
                ? "HOST"
                : "JOINED"
            : "—";
          item.append(label);
          if (
            host &&
            player &&
            settings.format === 1 &&
            j % 2 &&
            seats.length >= 3
          ) {
            const swap = document.createElement("button");
            swap.className = "key";
            swap.textContent = "Team up";
            swap.ariaLabel = "Team up with " + alias(player.name);
            swap.onclick = () => channel.partner(j);
            item.append(swap);
          }
          item.append(status);
          $("roster").append(item);
        }
        $("go").textContent = own.ready ? "Cancel ready" : "Ready up";
        $("roomTip").textContent =
          need > 0
            ? "Waiting for " + need + " more. Share this link privately."
            : "Starts when everyone is ready. Click the game to capture your mouse.";
      },
      begin(config, seat) {
        id = seat;
        matchOptions = config;
        rival = formats[config.format] + " · " + mapsList[config.map];
        begin();
        game.loading = config.names.length;
        if (!document.pointerLockElement)
          notice("Click to capture mouse    /    Space to aim");
      },
      input(j, m) {
        if (
          !game ||
          finished ||
          j <= 0 ||
          j >= game.players.length ||
          m.round !== game.round ||
          m.life !== game.players[j].life
        )
          return;
        const next = clean(m.input);
        if (remote[j]?.fire && !next.fire) {
          next.fire = true;
          next.ray = remote[j].ray;
          next.shot = remote[j].shot;
        }
        remote[j] = next;
        expiry[j] = performance.now() + 650;
        latencies[j] =
          clamp(Number(m.ping) || 0, 0, 180) +
          clamp(Number(m.buffer) || 65, 50, 115);
      },
      state(g) {
        if (game && id > 0) message({ type: "state", g });
      },
    },
  );
}

function configure(which) {
  mode = which;
  const h = mode === "heist";
  menu(
    h ? "Bank heist" : "Sniper duel",
    "<p>" +
      (h
        ? "Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4."
        : "Deadfall opens the valley for flanking. Watch for scope glint. Press V to change magnification and B to change reticle.") +
      "</p>" +
      (h ? select("role", "Open as", ["Robber", "Hunter"], role) : "") +
      select(
        "difficulty",
        "Bot difficulty",
        ["Recruit", "Veteran", "Elite"],
        level,
      ) +
      select("personality", "Bot style", personalities, style) +
      (h ? chooser() : playlist(false)) +
      action("Start match →") +
      (h ? "" : action("Practice range", "training", "alt")),
    home,
    h ? "Meridian Bank   /   vs bot" : "Sniper   /   vs bot",
  );
  bindPlaylist();
  if (!h) $("training").onclick = practice;
  $("personality").onchange = (e) => (style = e.target.selectedIndex);
  if (h) pick();
  if (h) $("role").onchange = (e) => (role = e.target.selectedIndex);
  $("difficulty").onchange = (e) => (level = e.target.selectedIndex);
  $("go").onclick = () => {
    if (!prepare()) return;
    if (!h)
      matchOptions = setup(0, selection.rule, selection.map, [
        alias(callsign),
        personalities[style],
      ]);
    begin();
    lock();
  };
}
function online(prefill = "") {
  mode = "duel";
  menu(
    "Private match",
    (document.body.dataset.rooms === "lan"
      ? "<p>Both players must open this LAN server. Share the host’s network address and room code.</p>"
      : "<p>Relay uses a shared test service. Game data is encrypted. Share the link with friends only. Direct exposes network addresses.</p>") +
      '<label>Callsign<input type="text" id="callsign" maxlength="16" autocomplete="off"></label>' +
      (useRelay() && !prefill
        ? select(
            "transport",
            "Connection",
            ["Encrypted relay • beta", "Direct"],
            direct ? 1 : 0,
          )
        : "") +
      select(
        "mode",
        "Mode",
        ["Sniper battle", "Bank heist"],
        mode === "heist" ? 1 : 0,
      ) +
      '<div id="side"></div>' +
      action("Host match") +
      '<input type="text" id="code" placeholder="Room code or invite link" aria-label="Room code" maxlength="240" autocomplete="off">' +
      action("Join match", "join", "alt"),
  );
  $("callsign").value = alias(callsign);
  $("callsign").oninput = (e) => {
    callsign = e.target.value;
    save();
  };
  if ($("transport"))
    $("transport").onchange = (e) => {
      direct = !!e.target.selectedIndex;
      side();
    };
  const side = () => {
    mode = $("mode").selectedIndex ? "heist" : "duel";
    $("side").innerHTML =
      mode === "heist"
        ? select("role", "Open as", ["Robber", "Hunter"], role)
        : playlist(useRelay() && !direct);
    bindPlaylist();
    if ($("role")) $("role").onchange = (e) => (role = e.target.selectedIndex);
  };
  $("mode").onchange = side;
  side();
  $("go").onclick = () => room("");
  $("code").value = prefill;
  if (prefill) {
    $("go").hidden = true;
    $("mode").parentElement.hidden = true;
    $("side").hidden = true;
    panel.querySelector("p").textContent =
      "Your friend sent you an invite. Join to see the mode and role. Connect only to people you trust.";
  }
  $("join").onclick = () => {
    const key = $("code").value.trim().split("#").pop().toUpperCase();
    if (!/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(key)) {
      notice("Enter the full room code.");
      return;
    }
    room(key);
  };
  $("code").onkeydown = (e) => {
    if (e.code === "Enter") $("join").click();
  };
}
function room(code) {
  if (!prepare()) return;
  if (code.length === 20 || (!code && mode === "duel" && useRelay() && !direct))
    return squad(code);
  if (!code && mode === "duel")
    matchOptions = setup(0, selection.rule, selection.map, [
      alias(callsign),
      "Guest",
    ]);
  id = code ? 1 : 0;
  hostReady = guestReady = false;
  $("settingsBtn").disabled = $("help").disabled = true;
  menu("Connecting", "<p>Contacting the room service…</p>");
  ping = 0;
  rival = "Opponent";
  const viaRelay = useRelay() && (code ? code.length === 16 : !direct);
  const transport = viaRelay ? rooms.bind(null, endpoint) : connect;
  gauge = meter(
    (m) => channel?.send(m),
    (ms) => (ping = ms),
  );
  channel = transport(
    code,
    (key) => {
      menu(
        "Room open",
        '<p>Send this code to your friend and keep this tab open.</p><input id="invite" readonly type="text">' +
          action("Copy invite link") +
          "<p>Waiting for opponent…</p>",
      );
      $("invite").value = key;
      $("go").onclick = async () => {
        try {
          await navigator.clipboard.writeText(
            (location.protocol === "file:"
              ? "https://drewsephski.github.io/cold-bore/"
              : location.href.split("#")[0]) +
              "#" +
              key,
          );
          notice("Invite link copied");
        } catch {
          $("invite").select();
          notice("Copy the selected room code.");
        }
      };
    },
    () => {
      channel.send({ type: "name", name: alias(callsign) });
      if (!id) {
        channel.send({
          type: "setup",
          mode,
          role,
          options: matchOptions,
          name: alias(callsign),
        });
        lobby();
      }
    },
    message,
    (reason) => {
      home();
      menu(
        "Disconnected",
        '<p id="connectionIssue"></p>' + action("Private match"),
        home,
      );
      $("connectionIssue").textContent = reason;
      $("go").onclick = () => online(code);
    },
    (status) => {
      if (game) return notice(status);
      const line = panel.querySelector("p");
      if (line) line.textContent = status;
    },
  );
}
function lobby() {
  menu(
    "Match lobby",
    "<p>" +
      (mode === "heist"
        ? "Bank heist. You start as the " +
          (role === id ? "robber" : "hunter") +
          ". Roles switch each round."
        : "Sniper battle. Ready up to start.") +
      "</p>" +
      (mode === "heist" ? chooser() : "") +
      '<div class="row"><span id="players"></span><kbd id="peerStatus">IN LOBBY</kbd></div>' +
      action("Ready up"),
  );
  showNames();
  pick();
  $("go").onclick = () => {
    lock();
    if ($("loadout")) $("loadout").disabled = true;
    $("go").disabled = true;
    $("go").textContent = "Waiting for opponent";
    if (id) channel.send({ type: "ready", slot: chosen });
    else {
      channel.send({ type: "ready", slot: chosen });
      hostReady = true;
      tryStart();
    }
  };
}
function showNames() {
  if ($("players"))
    $("players").textContent = alias(callsign) + "  /  " + rival;
}
function tryStart() {
  if (hostReady && guestReady) {
    channel.send({ type: "begin", slot: chosen });
    begin();
  }
}
function message(m) {
  lastContact = performance.now();
  if (gauge?.accept(m, lastContact)) return;
  if (m.type === "name" || m.type === "setup") {
    rival = alias(m.name);
    showNames();
  }
  if (m.type === "ready" && $("peerStatus"))
    $("peerStatus").textContent = "READY";
  if (m.type === "rematch" && game?.phase === "over") {
    peerAgain = true;
    restart();
    return;
  }
  if (id > 0) {
    if (m.type === "setup" && !game) {
      mode = m.mode === "heist" ? "heist" : "duel";
      role = m.role === 1 ? 1 : 0;
      if (mode === "duel" && valid(m.options?.rule) && validMap(m.options?.map))
        matchOptions = setup(0, m.options.rule, m.options.map, [
          rival,
          alias(callsign),
        ]);
      lobby();
    }
    if (m.type === "begin" && !game) {
      otherWeapon = validSlot(m.slot) ? m.slot : 0;
      begin();
    }
    if (
      m.type === "state" &&
      game &&
      !finished &&
      Array.isArray(m.g?.players) &&
      m.g.players.length === game.players.length &&
      m.g.format === game.format &&
      m.g.rule === game.rule &&
      m.g.map === game.map &&
      m.g.mode === mode &&
      m.g.players.every(
        (p) =>
          validSlot(p?.weapon) &&
          [p.x, p.z, p.yaw, p.hp].every(Number.isFinite),
      ) &&
      Array.isArray(m.g.broken) &&
      Array.isArray(m.g.open) &&
      m.g.escape &&
      ["live", "ready", "result", "over"].includes(m.g.phase) &&
      Number.isFinite(m.g.time) &&
      Number.isFinite(m.g.timer) &&
      Array.isArray(m.g.scores) &&
      m.g.scores.length === game.players.length &&
      m.g.scores.every(Number.isInteger) &&
      Array.isArray(m.g.stats) &&
      m.g.stats.length === game.players.length &&
      Array.isArray(m.g.events) &&
      m.g.events.every(
        (e) =>
          !!e && (!["fire", "reload"].includes(e.type) || validSlot(e.slot)),
      ) &&
      (!m.g.replay || validSlot(m.g.replay.slot))
    ) {
      if (m.g.time < game.time && m.g.phase !== "ready") return;
      if (
        !Array.isArray(m.g.names) ||
        m.g.names.length !== game.players.length ||
        (m.g.replay &&
          (!m.g.players[m.g.replay.victim] || !m.g.players[m.g.replay.id]))
      )
        return;
      game = m.g;
      sync();
      effects(game.events);
      game.events = [];
    }
  } else {
    if (m.type === "ready" && !game) {
      otherWeapon = validSlot(m.slot) ? m.slot : 0;
      guestReady = true;
      tryStart();
    }
    if (
      m.type === "input" &&
      game &&
      m.round === game.round &&
      m.life === game.players[1].life
    ) {
      const next = clean(m.input);
      if (opponent.fire && !next.fire) {
        next.fire = true;
        next.ray = opponent.ray;
        next.shot = opponent.shot;
      }
      opponent = next;
      onlineTimeout = performance.now() + 500;
    }
  }
}
function prepare() {
  wake();
  try {
    view ??= new View();
    view.configure(prefs);
    // Geometry loads once the host confirms the map.
    if (mode === "heist") view.load(mode);
    return true;
  } catch (e) {
    console.error(e);
    notice(
      "WebGL 2 is required. Enable hardware acceleration or try another browser.",
    );
    return false;
  }
}
function sync() {
  if (lastRound === game.round && lastLife === game.players[id].life) return;
  if (lastRound !== game.round) {
    remote = game.players.map((q) => clean({ yaw: q.yaw }));
    expiry = [];
    latencies = game.players.map(() => 0);
  }
  taps.reset();
  lastLife = game.players[id].life;
  prediction.reset();
  look.reset();
  view.ray = null;
  lastRound = game.round;
  skip = false;
  if (ai && game.mode === "heist")
    game.loadout[1] = [0, 3, 1, 2][(game.round - 1) % 4];

  keys = {};
  input = clean(game.players[id]);
  input.scope = false;
  input.fire = false;
  input.z = 0;
  input.x = 0;
  opponent = clean({ yaw: game.players[id ? 0 : 1].yaw });
}
function begin() {
  view.load(mode, matchOptions?.map, matchOptions?.format === 2);
  lastContact = performance.now();
  stalled = again = peerAgain = false;
  active = mode === "heist" ? chosen : sniper;
  const slots = [chosen, channel ? otherWeapon : 0];
  game = newGame(mode, role, id ? slots.reverse() : slots, matchOptions);
  ai = channel ? null : bot(level, style);
  prediction.reset();
  historyBuffer = channel ? new History() : null;
  lastRound = 0;
  finished = false;
  paused = false;
  acc = 0;
  lastSent = 0;
  lastStep = 0;
  breathAt = 0;
  foeStep = 0;
  sync();
  ui.hidden = true;
}
function useFreeMouse() {
  if (freeMouse) return;
  freeMouse = true;
  notice("Mouse capture unavailable. Move to aim, use arrow keys to turn.");
}
function lock() {
  wake();
  freeMouse = false;
  look.reset();
  try {
    const relative = () => canvas.requestPointerLock()?.catch(useFreeMouse);
    if (prefs.device === 1) relative();
    else
      canvas.requestPointerLock({ unadjustedMovement: true })?.catch((e) => {
        if (e.name === "NotSupportedError") relative();
        else useFreeMouse();
      });
  } catch {
    useFreeMouse();
  }
}
document.onpointerlockerror = () => {
  if (game && !document.pointerLockElement) useFreeMouse();
};
function pause() {
  if (game?.range) return leavePractice();
  if (!game || finished) return;
  paused = true;
  keys = {};
  input = clean({ yaw: input.yaw, pitch: input.pitch });
  menu(
    channel ? "Match live" : "Paused",
    "<p>" +
      (channel
        ? "The online round continues while this menu is open."
        : "Take a breath. The round clock is stopped.") +
      "</p>" +
      action("Resume") +
      action("Controls", "guide", "alt") +
      action("Leave match", "quit", "alt"),
    null,
  );
  $("go").onclick = () => {
    paused = false;
    ui.hidden = true;
    lock();
  };
  $("guide").onclick = help;
  $("quit").onclick = home;
}
function restart() {
  if (!again || !peerAgain) return;
  role = 1 - role;
  begin();
}
function finish() {
  finished = true;
  document.exitPointerLock?.();
  const won = winner(game, id);
  if (won) wins++;
  else losses++;
  const stats = game.stats[id];
  record(
    prefs,
    mode,
    [game.scores[id], rivalScore(game, id)],
    stats,
    channel ? rival : personalities[style],
  );
  save();
  const accuracy = stats.shots
    ? Math.round((100 * stats.hits) / stats.shots)
    : 0;
  const recap = [
    ["Eliminations", stats.kills],
    ["Accuracy", accuracy + "%"],
    ["Shots landed", stats.hits + " / " + stats.shots],
    ["Headshots", stats.headshots],
    ["Damage", stats.damage],
    ["Longest elimination", stats.longest || 0],
    ...(game.mode === "heist" ? [["Extractions", stats.extractions]] : []),
  ]
    .map(
      ([k, v]) =>
        '<div class="row">' +
        k +
        "<kbd>" +
        String(v).replace(/[^0-9% /]/g, "") +
        "</kbd></div>",
    )
    .join("");
  menu(
    won ? "Victory" : "Defeat",
    "<p>Final score &nbsp; " +
      game.scores[id] +
      " – " +
      rivalScore(game, id) +
      "</p>" +
      (group()
        ? game.names
            .map(
              (name, j) =>
                '<div class="row">' +
                alias(name) +
                "<kbd>" +
                game.scores[j] +
                " PTS · " +
                game.stats[j].kills +
                " K</kbd></div>",
            )
            .join("")
        : "") +
      recap +
      action(
        group()
          ? "Vote to return to lobby"
          : channel
            ? "Request rematch"
            : "Play again",
      ) +
      action("Main menu", "quit", "alt"),
    null,
    "Match complete",
  );
  $("go").onclick = () => {
    if (group()) {
      $("go").disabled = true;
      $("go").textContent = "Waiting for lobby";
      channel.rematch();
      return;
    }
    lock();
    if (!channel) {
      begin();
      return;
    }
    again = true;
    channel.send({ type: "rematch" });
    $("go").disabled = true;
    $("go").textContent = "Waiting for rematch";
    restart();
  };
  $("quit").onclick = home;
}
function help() {
  if (channel && !game) return;
  menu(
    "Controls",
    [
      ["Move / Look", "Movement keys / Mouse or arrows"],
      ["Inspect weapon", "Hold I"],
      ["Zoom / reticle", "V / B"],
      ["Security booth", "Hold Q / E for power"],
      ["Shutters", "E"],
      ["Aim", (toggle ? "Tap" : "Hold") + " Space / Hold RMB"],
      ["Fire", "F / Left click"],
      ["Heist weapons", "1  2  3  4"],
      ["Skip shot replay", "Enter"],
      ["Sprint / Steady scope", "Hold Shift"],
      ["Crouch", "Hold C"],
      ["Reload", "R"],
      ["Vault / Extract", "Hold E"],
      ["Pause / Release mouse", "Esc"],
    ]
      .map(([a, b]) => '<div class="row">' + a + "<kbd>" + b + "</kbd></div>")
      .join("") +
      "<p>At 160 m a round takes about 0.2 s and drops 20 cm. Lead moving targets. An M-24 hit to the head or chest is lethal.</p>",
    game ? pause : home,
  );
  panel.insertAdjacentHTML(
    "afterbegin",
    action("Edit bindings", "bind", "alt"),
  );
  $("bind").onclick = remap;
}
function remap() {
  menu(
    "Key bindings",
    Object.keys(bindings)
      .map(
        (k) =>
          '<div class="row">' +
          bindings[k] +
          '<button class="key" data-k="' +
          k +
          '"></button></div>',
      )
      .join("") + action("Restore defaults", "reset", "alt"),
    help,
  );
  for (const b of panel.querySelectorAll(".key")) {
    const k = b.dataset.k;
    b.textContent = (prefs.binds[k] || k).replace("Key", "");
    b.onclick = () => {
      remap();
      binding = k;
      panel.querySelector('[data-k="' + k + '"]').textContent = "PRESS KEY";
    };
  }
  $("reset").onclick = () => {
    prefs.binds = {};
    save();
    remap();
  };
}
function career() {
  const t = prefs.totals;
  menu(
    "Service record",
    [
      ["Matches", wins + losses],
      ["Wins", wins],
      ["Accuracy", Math.round((100 * t.hits) / Math.max(1, t.shots)) + "%"],
      ["Headshots", t.headshots],
      ["Longest elimination", t.longest + " m"],
      ["Extractions", t.extractions],
    ]
      .map(([k, v]) => '<div class="row">' + k + "<kbd>" + v + "</kbd></div>")
      .join("") +
      select(
        "skin",
        "Sleeve finish",
        [
          "Olive",
          wins >= 1 ? "Arctic" : "Arctic · win 1",
          wins >= 3 ? "Carbon" : "Carbon · win 3",
        ],
        prefs.skin,
      ) +
      '<p>Recent matches</p><div id="recent"></div>',
    home,
    "Career   /   This device",
  );
  for (const [j, limit] of [0, 1, 3].entries())
    $("skin").options[j].disabled = wins < limit;
  $("skin").onchange = (e) => {
    prefs.skin = e.target.selectedIndex;
    save();
  };
  for (const match of prefs.past) {
    const r = document.createElement("div");
    r.className = "row";
    r.textContent =
      match.mode.toUpperCase() +
      "  /  " +
      match.opponent +
      "    " +
      match.score.join(" – ");
    $("recent").append(r);
  }
  display(true);
  if (!prefs.past.length)
    $("recent").textContent = "Complete a match to see your history.";
}
$("career").onclick = career;
$("locker").onclick = () => {
  menu(
    "Armory",
    chooser() +
      '<div class="turn"><button id="prevGun">← Previous</button><button id="nextGun">Next →</button></div><p>Select your starting weapon for bank heist. Sniper battles use the M-24.</p>' +
      action("Play bank heist"),
    home,
    "Loadout   /   Press 1–4",
  );
  pick();
  $("prevGun").onclick = () =>
    $("loadout").querySelectorAll("button")[(chosen + 3) % 4].click();
  $("nextGun").onclick = () =>
    $("loadout").querySelectorAll("button")[(chosen + 1) % 4].click();
  $("go").onclick = () => configure("heist");
};
function settings() {
  if (finished || (channel && !game)) return;
  menu(
    "Settings",
    select("device", "Input profile", ["Mouse", "Trackpad"], prefs.device) +
      '<label>Look speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="' +
      sense +
      '"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="' +
      volume +
      '"></label>' +
      select("aimMode", "Space to aim", ["Toggle", "Hold"], toggle ? 0 : 1) +
      select("replays", "Shot replays", ["On", "Off"], replays ? 0 : 1) +
      select("quality", "Preset", [...presets, "Auto"], prefs.quality) +
      select(
        "power",
        "Magnification",
        magnifications.map((x) => x + "×"),
        prefs.zoomIndex,
      ) +
      select("reticle", "Reticle", reticles, prefs.reticle) +
      select(
        "cycle",
        "Bolt action",
        ["Lower to cycle", "Stay scoped"],
        prefs.cycle ? 0 : 1,
      ) +
      select("metrics", "Performance display", ["Off", "On"], +prefs.metrics) +
      select("minimal", "HUD", ["Standard", "Minimal"], prefs.minimal ? 1 : 0) +
      '<label>Field of view<input id="fov" type="range" min="55" max="92" value="' +
      prefs.fov +
      '"></label>' +
      weapons
        .map(
          (w, i) =>
            "<label>" +
            w.name +
            ' aim speed<input type="range" min=".3" max="2" step=".05" id="ads' +
            i +
            '" value="' +
            prefs.ads[i] +
            '"></label>',
        )
        .join("") +
      action("Key bindings", "bind", "alt") +
      select("scale", "HUD text", ["Standard", "Larger"], +!!prefs.large) +
      select("motion", "Weapon motion", ["Full", "Reduced"], +!!prefs.reduced) +
      (!game && !channel
        ? action("Run 30-second benchmark", "benchmark")
        : "") +
      action("Restore settings", "defaults", "alt"),
    game ? pause : home,
  );
  sections(panel, "Graphics");
  if ($("benchmark")) $("benchmark").onclick = () => ready.then(runTrial);
  $("scale").onchange = (e) => {
    prefs.large = !!e.target.selectedIndex;
    apply();
  };
  $("motion").onchange = (e) => {
    prefs.reduced = !!e.target.selectedIndex;
    apply();
  };
  $("defaults").onclick = () => {
    if ($("defaults").textContent === "Restore settings") {
      $("defaults").textContent = "Confirm reset · keep records and bindings";
      return;
    }
    const { past, totals, skin, binds } = prefs;
    prefs = { ...structuredClone(defaults), past, totals, skin, binds };
    prefs.optics = [prefs.ads.slice(), prefs.ads.slice()];
    device(0);
    toggle = replays = true;
    volume = 0.65;
    mute = false;
    soundIcon();
    apply();
    settings();
  };
  $("bind").onclick = remap;
  function apply() {
    save();
    view?.configure(prefs);
  }
  $("fov").oninput = (e) => {
    prefs.fov = +e.target.value;
    apply();
  };
  $("quality").onchange = (e) => {
    prefs.quality = e.target.selectedIndex;
    apply();
  };
  $("power").onchange = (e) => {
    prefs.zoomIndex = e.target.selectedIndex;
    apply();
  };
  $("reticle").onchange = (e) => {
    prefs.reticle = e.target.selectedIndex;
    apply();
  };
  $("cycle").onchange = (e) => {
    prefs.cycle = !e.target.selectedIndex;
    apply();
  };
  $("metrics").onchange = (e) => {
    prefs.metrics = !!e.target.selectedIndex;
    apply();
  };
  $("minimal").onchange = (e) => {
    prefs.minimal = !!e.target.selectedIndex;
    apply();
  };
  weapons.forEach(
    (w, i) =>
      ($("ads" + i).oninput = (e) => {
        prefs.ads[i] = +e.target.value;
        save();
      }),
  );
  $("aimMode").onchange = (e) => {
    toggle = e.target.selectedIndex === 0;
    keys.aimLatch = false;
    save();
  };
  $("replays").onchange = (e) => {
    replays = e.target.selectedIndex === 0;
    save();
  };
  $("device").onchange = (e) => {
    device(e.target.selectedIndex);
    weapons.forEach((_, j) => ($("ads" + j).value = prefs.ads[j]));
    $("sensitivity").value = sense;
    for (const s of panel.querySelectorAll("#sensitivity,[id^=ads]"))
      s.dispatchEvent(new Event("input"));
    save();
  };
  $("sensitivity").oninput = (e) => {
    sense = +e.target.value;
    prefs.speeds[prefs.device] = sense;
    save();
  };
  $("volume").oninput = (e) => {
    volume = +e.target.value;
    mute = !volume;
    soundIcon();
    save();
  };
}
document
  .querySelectorAll("[data-go]")
  .forEach(
    (b) =>
      (b.onclick = () =>
        b.dataset.go === "online" ? online() : configure(b.dataset.go)),
  );
$("help").onclick = help;
$("settingsBtn").onclick = settings;
$("audio").onclick = () => {
  mute = !mute;
  soundIcon();
  wake();
  save();
};
$("full").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notice("Fullscreen unavailable");
  }
};
window.onresize = () => view?.resize();
document.oncontextmenu = (e) => {
  if (game) e.preventDefault();
};
document.onpointerlockchange = () => {
  look.reset();
  if (document.pointerLockElement) freeMouse = false;
  else if (game && !finished && !freeMouse) pause();
};
window.onblur = () => {
  if (game && !paused && !finished) {
    document.exitPointerLock?.();
    pause();
  }
};
document.onkeydown = (e) => {
  if (trial) {
    if (e.code === "Escape") endTrial();
    return;
  }
  if (!game && e.target.matches("input[type=text]") && e.code !== "Escape")
    return;
  if (binding) {
    e.preventDefault();
    if (e.code === "Escape") return remap();
    if (!/^(Key[A-Z]|Space|ShiftLeft)$/.test(e.code))
      return notice("Use a letter, Space or left Shift.");
    const other = translate(e.code, prefs.binds);
    if (bindings[other]) prefs.binds[other] = prefs.binds[binding] || binding;
    prefs.binds[binding] = e.code;
    save();
    remap();
    return;
  }
  const translated = translate(e.code, prefs.binds);
  if (e.code === "Escape") {
    if (game && !paused && !finished) {
      document.exitPointerLock?.();
      pause();
    } else if (!ui.hidden && !panel.hidden && $("back")) $("back").click();
  }
  const slot = /^(Digit|Numpad)[1-4]$/.test(e.code)
    ? Number(e.code.at(-1)) - 1
    : -1;
  if (
    !game &&
    !panel.hidden &&
    $("loadout") &&
    !$("loadout").disabled &&
    slot >= 0
  ) {
    $("loadout").querySelectorAll("button")[slot].click();
    return;
  }
  if (game && !paused && !finished) {
    if (
      game.range &&
      ["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash"].includes(
        e.code,
      )
    ) {
      e.preventDefault();
      if (e.code === "Backslash") {
        device(1 - prefs.device);
      } else if (e.code.startsWith("Bracket")) {
        prefs.ads[sniper] = clamp(
          prefs.ads[sniper] + (e.code === "BracketLeft" ? -0.05 : 0.05),
          0.3,
          2,
        );
      } else {
        sense = clamp(sense + (e.code === "Minus" ? -0.05 : 0.05), 0.15, 3);
        prefs.speeds[prefs.device] = sense;
      }
      save();
      return;
    }
    if (!e.metaKey && !e.ctrlKey && !e.altKey && e.code !== "Tab")
      e.preventDefault();
    if (e.code === "Enter" && game.phase === "result") skip = true;
    if (e.repeat) return;
    if (translated === "KeyV" || translated === "KeyB") {
      const zoom = translated === "KeyV",
        key = zoom ? "zoomIndex" : "reticle";
      view[key] = prefs[key] = (prefs[key] + 1) % 3;
      notice(
        zoom
          ? magnifications[prefs.zoomIndex] + "× magnification"
          : reticles[prefs.reticle],
      );
      save();
      return;
    }
    if (slot >= 0 && game.mode === "heist") {
      active = slot;
      keys.aimLatch = false;
    }
    if (translated === "KeyF") trigger();
    press(keys, translated, toggle);
  }
};
document.onkeyup = (e) => (keys[translate(e.code, prefs.binds)] = false);
document.onmousemove = (e) => {
  if (
    !game ||
    paused ||
    finished ||
    (!freeMouse && !document.pointerLockElement)
  )
    return;
  if (game.phase === "result" || !game.players[id].hp || input.camera) return;
  const scale = gain(
    view.cam.fov,
    prefs.fov,
    prefs.device,
    sense,
    view.zoom,
    prefs.ads[game.players[id].weapon],
  );
  look.turn(input, e.movementX, e.movementY, performance.now(), scale);
};
function trigger() {
  if (game.phase !== "live" || !game.players[id].hp) return;
  input.fire = true;
  input.ray = view.ray ? { ...view.ray } : undefined;
}
canvas.onmousedown = (e) => {
  if (!game || paused || finished) return;
  if (!document.pointerLockElement && !freeMouse) {
    lock();
    return;
  }
  keys["Mouse" + e.button] = true;
  if (e.button === 0) trigger();
};
document.onmouseup = (e) => {
  keys["Mouse" + e.button] = false;
};
function controls() {
  const key = (s) => Number(!!keys["Key" + s]);
  Object.assign(input, buttons(keys, toggle));
  input.slot = active;
  input.z = key("W") - key("S");
  input.x = key("D") - key("A");
  input.run = input.focus = !!(keys.ShiftLeft || keys.ShiftRight);
  input.low = !!key("C");
  input.reload = !!key("R");
  input.use = !!key("E");
  input.inspect = !!key("I") && !input.held && !input.fire;
  input.camera =
    !!key("Q") &&
    mode === "heist" &&
    game.power &&
    Math.hypot(game.players[id].x - 13, game.players[id].z) < 2.6;
  if (input.camera) {
    input.fire = input.held = input.scope = false;
    input.z = input.x = 0;
  }
}
function frame(now) {
  requestAnimationFrame(frame);
  const elapsed = (now - previous) / 1000;
  const delta = Math.min(elapsed, 0.16);
  if (view) view.realDelta = elapsed;
  previous = now;
  if (trial) {
    const result = trial.frame(now, view);
    $("timer").textContent =
      (trial.elapsed < 2000
        ? "Warming up"
        : "Benchmark   /   " +
          Math.max(0, Math.ceil(32 - trial.elapsed / 1000)) +
          " s") + "    ·    Esc to cancel";
    if (result) endTrial(result);
    return;
  }
  if (preview && !game && !ui.hidden)
    armory?.draw(
      now,
      preview === "operator" ? 2 : chosen,
      preview === "operator",
      partySize,
      prefs.reduced,
    );
  outdoor(game && game.map === 3 && !finished && (!paused || channel));
  if (!game || finished || (paused && !channel)) return;
  controls();
  if (!paused) {
    const amount = delta * (input.scope ? 0.27 : 1.9);
    input.yaw +=
      amount * ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0));
    input.pitch = clamp(
      input.pitch +
        amount * ((keys.ArrowUp ? 1 : 0) - (keys.ArrowDown ? 1 : 0)),
      -1.47,
      1.47,
    );
  }
  if (game.range) {
    acc += delta;
    while (acc >= dt) {
      const target = game.players[1];
      target.shield = 0;
      target.z = game.map === 3 ? -56 : -68;
      target.x = [2, -2, 8, -11, 4, -9][target.life % 6];
      input.reload = !game.players[0].ammo || input.reload;
      game.players[0].spare = 20;
      step(game, [input, clean({ yaw: Math.PI, scope: true })]);
      input.fire = false;
      acc -= dt;
    }
    effects(game.events);
    game.events = [];
    view.ping = null;
    view.tuning =
      (prefs.device ? "TRACKPAD" : "MOUSE") +
      "   /   LOOK  " +
      sense.toFixed(2) +
      "   /   SCOPE  " +
      prefs.ads[sniper].toFixed(2);
    view.draw(game, 0, input, delta, false);
    const score = game.stats[0];
    canvas.setAttribute(
      "aria-label",
      "Practice range, " +
        score.shots +
        " shots, " +
        score.hits +
        " hits, " +
        view.tuning,
    );
    return;
  }
  if (group()) ping = channel.ping;
  else if (channel) gauge.tick(now);
  if (
    channel &&
    (!group() || (id > 0 && !game.loading)) &&
    now - lastContact > 2500
  ) {
    if (!stalled) {
      notice("Waiting for opponent…");
      stalled = true;
    }
    if (now - lastContact > 23000) {
      home();
      notice("Connection lost. Return to Private match to reconnect.");
      return;
    }
    // Keep both clients responsive while waiting for the other tab to resume.
    if (now - lastSent > 500) {
      channel.send({ type: "heartbeat" });
      lastSent = now;
    }
    return;
  }
  if (stalled) {
    stalled = false;
    notice("Opponent connected");
  }
  if (id === 0) {
    if (group()) game.loading = channel.waiting;
    if (!game.loading) acc += delta;
    while (acc >= dt) {
      if (channel && now > onlineTimeout && !opponent.fire)
        opponent = clean({ yaw: opponent.yaw, pitch: opponent.pitch });
      const second = ai ? ai(game) : opponent;
      if (ai && game.mode === "heist" && game.phase === "ready")
        second.slot = game.loadout[1];
      if (group()) {
        const controls = game.players.map((q, j) =>
          j === 0
            ? input
            : now < expiry[j] || remote[j].fire
              ? remote[j]
              : clean({ yaw: q.yaw, pitch: q.pitch }),
        );
        step(
          game,
          controls.map((c, j) => (j ? consume(game.players[j], c) : c)),
          historyBuffer,
          latencies,
        );
        for (const r of remote) r.fire = false;
      } else
        step(
          game,
          [input, channel ? consume(game.players[1], second) : second],
          historyBuffer,
          channel ? [0, ping + 65] : null,
        );
      acc -= dt;
      input.fire = opponent.fire = false;
      sync();
    }
    if (
      channel &&
      (now - lastSent > (group() ? 66 : channel.kind === "relay" ? 78 : 32) ||
        game.events.length ||
        game.phase === "over")
    ) {
      channel.send({ type: "state", g: game });
      lastSent = now;
    }
    effects(game.events);
    game.events = [];
  } else if (
    now - lastSent > (group() ? 66 : channel.kind === "relay" ? 78 : 28) ||
    input.fire
  ) {
    channel.send({
      type: "input",
      ...(group() ? { buffer: Math.round(prediction.delay) } : {}),
      input: taps.packet(input, game.players[id].ack || 0, now),
      round: game.round,
      life: game.players[id].life,
    });
    lastSent = now;
    input.fire = false;
  }
  const p = game.players[id];
  if (p.speed > 0.1 && game.time > lastStep && game.phase === "live") {
    footfall(p, 0.43, 0);
    lastStep = game.time + (p.speed > 4 ? 0.29 : 0.5);
  }
  const foe = game.players
    .filter((o) => o.id !== id && o.hp && o.speed > 1 && !o.low)
    .sort(
      (a, b) =>
        Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z),
    )[0];
  if (game.phase === "live") {
    if (foe && game.time > foeStep) {
      const [gain, pan] = spatial(foe);
      if (Math.hypot(foe.x - p.x, foe.z - p.z) < 18)
        footfall(foe, gain * 0.45, pan);
      foeStep = game.time + (foe.speed > 4 ? 0.29 : 0.51);
    }
    if (p.stamina < 27 && game.time > breathAt) {
      fx(7, 0.66);
      breathAt = game.time + 2.45;
    }
  }
  view.ping = channel && (!group() || id) ? ping : null;
  view.rival = channel ? rival : "";
  view.draw(
    channel && id ? prediction.draw(game, id, input, delta, now, ping) : game,
    id,
    input,
    delta,
    replays && !skip,
  );
  if (group() && game.loading) channel.rendered();
  canvas.dataset.ack = String(p.ack || 0);
  canvas.dataset.sent = String(taps.serial);
  canvas.dataset.seats = String(game.players.length);
  canvas.dataset.rule = String(game.rule);
  canvas.dataset.format = String(game.format);
  const description = `${game.mode === "heist" ? "Bank heist" : "Sniper duel"}, round ${game.round}, ${game.phase}, ${weapons[p.weapon].name}, ${p.ammo} rounds, ${p.hp} health`;
  if (canvas.getAttribute("aria-label") !== description)
    canvas.setAttribute("aria-label", description);
  if (game.phase === "over") finish();
}
soundIcon();
const invite = location.hash.slice(1).toUpperCase();
if (/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(invite))
  ready.then(() => online(invite));
else {
  home();
  ready.then(() => {
    if (!$("home").hidden) display(true);
  });
}
requestAnimationFrame(frame);
