import { History, Motion } from "./motion.js";
import { alias, meter } from "./protocol.js";
import { rooms } from "./rooms.js";
import { endpoint } from "./endpoint.js";
let callsign="Rookie", rival="Opponent", ping=0, gauge, direct=false, historyBuffer, prediction=new Motion()
const useRelay=()=>endpoint && document.body.dataset.rooms!=="lan"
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
import { bot } from "./bot.js";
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
  ({ mute, sense, volume, wins, losses, chosen, toggle, replays, callsign="Rookie" } = {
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
function pick() {
  choose(chosen, (n) => {
    chosen = n;
    save();
  });
}
function save() {
  try {
    localStorage.setItem(
      "cb1",
      JSON.stringify({
        mute,
        sense,
        volume,
        wins,
        callsign,losses,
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
function wake() {
  if (!window.AudioContext) return;
  if (!ctx) {
    ctx = new AudioContext();
    fetch("field.mp3")
      .then((r) => r.arrayBuffer())
      .then((b) => ctx.decodeAudioData(b))
      .then((v) => (samples = v))
      .catch(() => notice("Audio could not load."));
  }
  if (ctx.state === "suspended") ctx.resume();
}
function play(offset, duration, level = 1, rate = 1, delay = 0) {
  if (!samples || mute) return;
  const src = ctx.createBufferSource(),
    amp = ctx.createGain();
  src.buffer = samples;
  src.playbackRate.value = rate;
  amp.gain.value = volume * level;
  src.connect(amp).connect(ctx.destination);
  src.start(ctx.currentTime + delay, offset, duration);
}
function effects(events) {
  for (const e of events) {
    view.effect(e, id);
    if (e.type === "fire") {
      const w = weapons[e.slot];
      play(
        0.175,
        e.slot === sniper ? 2.8 : 0.64,
        (e.id === id ? 1 : 0.55) * (w.auto ? 0.55 : 0.83),
        w.rate * (e.id === id ? 1 : 0.87),
      );
      if (e.id === id && e.slot === sniper) play(4.21, 0.61, 1.3, 1, 0.63);
    }
    if (e.type === "reload" && e.id === id) {
      play(4.15, 0.75, 1.4, 0.84);
      play(4.15, 0.7, 1.4, 0.93, weapons[e.slot].reload * 0.73);
    }
    if (e.type === "alarm") notice("Vault breached   /   Cash in transit");
  }
}
function notice(s) {
  $("notice").textContent = s;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => ($("notice").textContent = ""), 3400);
}
function menu(title, body, back = home, tag = "Cold Bore") {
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
  $("record").textContent =
    wins + losses ? wins + " W   /   " + losses + " L" : "";
  if (location.hash)
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
}
const action = (label, name = "go", type = "act") =>
  '<button class="' + type + '" id="' + name + '">' + label + "</button>";
const select = (name, label, opts, v) =>
  "<label>" +
  label +
  '<select id="' +
  name +
  '">' +
  opts
    .map(
      (o, j) =>
        "<option " + (j === v ? "selected" : "") + ">" + o + "</option>",
    )
    .join("") +
  "</select></label>";
function configure(which) {
  mode = which;
  const h = mode === "heist";
  menu(
    h ? "Bank heist" : "Sniper duel",
    "<p>" +
      (h
        ? "Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4."
        : "Find the glint on the opposite roof. Stay scoped to line up a shot, but your lens can give you away. First to three wins.") +
      "</p>" +
      (h ? select("role", "Open as", ["Robber", "Hunter"], role) : "") +
      select(
        "difficulty",
        "Bot difficulty",
        ["Recruit", "Veteran", "Elite"],
        level,
      ) +
      (h ? chooser() : "") +
      action("Start match →"),
    home,
    h ? "Meridian Bank   /   vs bot" : "Northline    /    vs bot",
  );
  if (h) pick();
  if (h) $("role").onchange = (e) => (role = e.target.selectedIndex);
  $("difficulty").onchange = (e) => (level = e.target.selectedIndex);
  $("go").onclick = () => {
    if (!prepare()) return;
    begin();
    lock();
  };
}
function online(prefill = "") {
  menu(
    "Private match",
    (document.body.dataset.rooms === "lan"
      ? "<p>Both players must open this LAN server. Share the host’s network address and room code.</p>"
      : "<p>Relay uses EMQX’s shared test service. Game data is encrypted with the invite code. Direct mode shares network addresses. Use a nickname and invite trusted friends only.</p>") +
      '<label>Callsign<input type="text" id="callsign" maxlength="16" autocomplete="off"></label>' +
      (useRelay()&&!prefill?select("transport","Connection",["Encrypted relay • beta","Direct"],direct?1:0):"")+
      select(
        "mode",
        "Mode",
        ["Sniper duel", "Bank heist"],
        mode === "heist" ? 1 : 0,
      ) +
      '<div id="side"></div>' +
      action("Host match") +
      '<input type="text" id="code" placeholder="Room code" aria-label="Room code" maxlength="16" autocomplete="off">' +
      action("Join match", "join", "alt"),
  );
  $("callsign").value=alias(callsign)
  $("callsign").oninput=e=>{callsign=e.target.value;save()}
  if($("transport"))$("transport").onchange=e=>direct=!!e.target.selectedIndex
  const side = () => {
    mode = $("mode").selectedIndex ? "heist" : "duel";
    $("side").innerHTML =
      mode === "heist"
        ? select("role", "Open as", ["Robber", "Hunter"], role)
        : "";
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
    const key = $("code").value.trim().toUpperCase();
    if (!/^(?:[A-Z2-9]{8}|[A-Z2-9]{16})$/.test(key)) {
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
  id = code ? 1 : 0;
  hostReady = guestReady = false;
  $("settingsBtn").disabled = $("help").disabled = true;
  menu("Connecting", "<p>Contacting the room service…</p>");
  ping=0
  rival="Opponent"
  const viaRelay=useRelay() && (code?code.length===16:!direct)
  const transport=viaRelay?rooms.bind(null,endpoint):connect
  gauge=meter(m=>channel?.send(m),ms=>ping=ms)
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
      channel.send({type:"name",name:alias(callsign)})
      if (!id) {
        channel.send({ type: "setup", mode, role, name:alias(callsign) });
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
      if(game)return notice(status);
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
        : "Northline rooftop duel. First to three wins.") +
      "</p>" +
      (mode === "heist" ? chooser() : "") +
      '<div class="row"><span id="players"></span><kbd id="peerStatus">IN LOBBY</kbd></div>'+action("Ready up"),
  );
  showNames()
  pick();
  $("go").onclick = () => {
    lock();
    if ($("loadout")) $("loadout").disabled = true;
    $("go").disabled = true;
    $("go").textContent = "Waiting for opponent";
    if (id) channel.send({ type: "ready", slot: chosen });
    else {
      channel.send({type:"ready",slot:chosen});hostReady = true;
      tryStart();
    }
  };
}
function showNames(){if($("players"))$("players").textContent=alias(callsign)+"  /  "+rival}
function tryStart() {
  if (hostReady && guestReady) {
    channel.send({ type: "begin", slot: chosen });
    begin();
  }
}
function message(m) {
  lastContact = performance.now();
  if(gauge?.accept(m,lastContact))return
  if(m.type==="name"||m.type==="setup"){rival=alias(m.name);showNames()}
  if(m.type==="ready"&&$("peerStatus"))$("peerStatus").textContent="READY"
  if(m.type === "rematch" && game?.phase === "over") {
    peerAgain = true;
    restart();
    return;
  }
  if (id === 1) {
    if (m.type === "setup" && !game) {
      mode = m.mode === "heist" ? "heist" : "duel";
      role = m.role === 1 ? 1 : 0;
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
      m.g.players.length === 2 &&
      m.g.mode === mode &&
      m.g.players.every((p) => validSlot(p?.weapon)) &&
      Array.isArray(m.g.scores) &&
      m.g.scores.length === 2 &&
      m.g.scores.every(Number.isInteger) &&
      Array.isArray(m.g.stats) &&
      m.g.stats.length === 2 &&
      Array.isArray(m.g.events) &&
      m.g.events.every(
        (e) => !["fire", "reload"].includes(e.type) || validSlot(e.slot),
      ) &&
      (!m.g.replay || validSlot(m.g.replay.slot))
    ) {
      if(m.g.time<game.time && m.g.phase!=="ready")return; game = m.g;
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
    if (m.type === "input" && game && m.round === game.round) {
      const next = clean(m.input);
      next.fire ||= opponent.fire;
      opponent = next;
      onlineTimeout = performance.now() + 500;
    }
  }
}
function prepare() {
  wake();
  try {
    view ??= new View();
    view.load(mode);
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
  if (lastRound === game.round) return;
  lastRound = game.round;
  skip = false;
  if (ai && game.mode === "heist")
    game.loadout[1] = [0, 3, 1, 2][(game.round - 1) % 4];

  keys = {};
  input = clean(game.players[id]);
  input.z = 0;
  input.x = 0;
  opponent = clean({ yaw: game.players[1 - id].yaw });
}
function begin() {
  view.load(mode);
  lastContact = performance.now();
  stalled = again = peerAgain = false;
  active = mode === "heist" ? chosen : sniper;
  const slots = [chosen, channel ? otherWeapon : 0];
  game = newGame(mode, role, id ? slots.reverse() : slots);
  ai = channel ? null : bot(level);
  prediction.reset(); historyBuffer=channel?new History():null;
  lastRound = 0;
  finished = false;
  paused = false;
  acc = 0;
  lastSent = 0;
  lastStep = 0;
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
  try {
    canvas.requestPointerLock()?.catch(useFreeMouse);
  } catch {
    useFreeMouse();
  }
}
document.onpointerlockerror = useFreeMouse;
function pause() {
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
  const won = game.scores[id] >= 3;
  if (won) wins++;
  else losses++;
  save();
  const stats = game.stats[id];
  const accuracy = stats.shots
    ? Math.round((100 * stats.hits) / stats.shots)
    : 0;
  const recap = [
    ["Accuracy", accuracy + "%"],
    ["Shots landed", stats.hits + " / " + stats.shots],
    ["Headshots", stats.headshots],
    ["Damage", stats.damage],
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
      game.scores[1 - id] +
      "</p>" +
      recap +
      action(channel ? "Request rematch" : "Play again") +
      action("Main menu", "quit", "alt"),
    null,
    "Match complete",
  );
  $("go").onclick = () => {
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
      ["Move / Look", "WASD / Mouse"],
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
}
function settings() {
  if (finished || (channel && !game)) return;
  menu(
    "Settings",
    '<label>Mouse speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="' +
      sense +
      '"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="' +
      volume +
      '"></label>' +
      select("aimMode", "Space to aim", ["Toggle", "Hold"], toggle ? 0 : 1) +
      select("replays", "Shot replays", ["On", "Off"], replays ? 0 : 1),
    game ? pause : home,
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
  $("sensitivity").oninput = (e) => {
    sense = +e.target.value;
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
    if (!e.metaKey && !e.ctrlKey && !e.altKey && e.code !== "Tab")
      e.preventDefault();
    if (e.code === "Enter" && game.phase === "result") skip = true;
    if (e.repeat) return;
    if (slot >= 0 && game.mode === "heist") {
      active = slot;
      keys.aimLatch = false;
    }
    if (e.code === "KeyF") input.fire = true;
    press(keys, e.code, toggle);
  }
};
document.onkeyup = (e) => (keys[e.code] = false);
document.onmousemove = (e) => {
  if (
    !game ||
    paused ||
    finished ||
    (!freeMouse && !document.pointerLockElement)
  )
    return;
  const scale =
    0.002 * sense * (input.scope ? weapons[game.players[id].weapon].scale : 1);
  input.yaw += e.movementX * scale;
  input.pitch = clamp(input.pitch - e.movementY * scale, -1.47, 1.47);
};
canvas.onmousedown = (e) => {
  if (!game || paused || finished) return;
  if (!document.pointerLockElement && !freeMouse) {
    lock();
    return;
  }
  keys["Mouse" + e.button] = true;
  if (e.button === 0) input.fire = true;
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
}
function frame(now) {
  requestAnimationFrame(frame);
  const delta = Math.min((now - previous) / 1000, 0.16);
  previous = now;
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
  if(channel)gauge.tick(now);
  if (channel && now - lastContact > 2500) {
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
    acc += delta;
    while (acc >= dt) {
      if (channel && now > onlineTimeout)
        opponent = clean({ yaw: opponent.yaw, pitch: opponent.pitch });
      const second = ai ? ai(game) : opponent;
      if (ai && game.mode === "heist") second.slot = game.loadout[1];
      step(game,[input,second],historyBuffer,channel?[0,ping+65]:null);
      acc -= dt;
      input.fire = opponent.fire = false;
      sync();
    }
    if (
      channel &&
      (now - lastSent > (channel.kind==="relay"?78:32) || game.events.length || game.phase === "over")
    ) {
      channel.send({ type: "state", g: game });
      lastSent = now;
    }
    effects(game.events);
    game.events = [];
  } else if (now - lastSent > (channel.kind==="relay"?78:28) || input.fire) {
    channel.send({ type: "input", input, round: game.round });
    lastSent = now;
    input.fire = false;
  }
  const p = game.players[id];
  if (p.speed > 0.1 && game.time > lastStep && game.phase === "live") {
    play(5.2, 0.42, 0.43, 0.84 + Math.random() * 0.25);
    lastStep = game.time + (p.speed > 4 ? 0.29 : 0.5);
  }
  view.ping=channel?ping:null; view.rival=channel?rival:""
  view.draw(channel&&id?prediction.draw(game,id,input,delta,now,ping):game, id, input, delta, replays && !skip);
  if (game.phase === "over") finish();
}
soundIcon();
const invite = location.hash.slice(1).toUpperCase();
if (/^(?:[A-Z2-9]{8}|[A-Z2-9]{16})$/.test(invite)) online(invite);
else home();
requestAnimationFrame(frame);
