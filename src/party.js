// One encrypted downstream broadcast per simulation update. Guests publish
// only controls and lobby choices. No host credentials or player accounts.
import { subscribe, privateRelay } from "./mqtt.js";
import { envelope } from "./rooms.js";
import { code } from "./net.js";
import { alias } from "./protocol.js";
import { validMap, mapsList, valid, minimum, limit, setup } from "./rules.js";
import { endpoint } from "./endpoint.js";

export function voted(players, fallback) {
  const tally = mapsList.map(() => 0);
  for (const p of players) if (validMap(p.vote)) tally[p.vote]++;
  return tally[fallback] === Math.max(...tally)
    ? fallback
    : tally.indexOf(Math.max(...tally));
}
export function party(invite, name, settings, ui) {
  const host = !invite,
    key = invite || code() + code() + code().slice(0, 4),
    uid = code() + code();
  const self = {
    uid,
    name: alias(name),
    ready: false,
    vote: host ? settings.map : null,
  };
  // A new WebGL scene can take longer to compile than an ordinary heartbeat.
  // Only start the countdown once every browser has rendered a first frame.
  const loaded = new Set();
  let grace = 0;
  const loading = () => Date.now() < grace;
  let seats = [self],
    config = null,
    epoch = 0,
    lastHost = "",
    seen = new Map(),
    serial = 0,
    incoming = Promise.resolve(),
    outgoing = Promise.resolve();
  let socket,
    bus,
    box,
    stopped = false,
    linked = false,
    retry,
    attempt = 0,
    deadline = Date.now() + 21000,
    latest = null;
  let lobbyShown = "",
    times = new Map(),
    lastEcho = 0;
  const connected = () => socket?.readyState === 1 && linked && !stopped;
  function send(message) {
    if (!connected() || socket.bufferedAmount > 160000) return;
    const ws = socket,
      frame = structuredClone({ uid, n: ++serial, epoch, ...message });
    outgoing = outgoing
      .then(async () => {
        const raw = await box.seal(frame);
        if (socket === ws && connected()) bus.publish(raw);
      })
      .catch(() => ws.close());
  }
  function report() {
    const j = seats.findIndex((p) => p.uid === uid);
    if (j < 0 || config) return;
    const snap = JSON.stringify([seats, settings, epoch]);
    if (lobbyShown !== snap) {
      lobbyShown = snap;
      ui.lobby({ seats, settings, id: j, key, host });
    }
  }
  function announce() {
    if (!connected()) return;
    if (host) {
      send({ kind: "list", seats, settings, config });
      if (!config) report();
      if (latest?.phase === "over") send({ kind: "world", g: latest });
    } else
      send({
        kind: "hello",
        name: self.name,
        ready: self.ready,
        vote: self.vote,
        echo: Date.now(),
      });
  }
  function back() {
    epoch++;
    config = null;
    loaded.clear();
    grace = 0;
    latest = null;
    for (const p of seats) {
      p.ready = false;
      delete p.again;
    }
    self.ready = false;
    lobbyShown = "";
    ui.reset();
    announce();
  }
  function check() {
    if (config || !host) return;
    if (
      seats.length >= minimum(settings.format) &&
      seats.every((p) => p.ready)
    ) {
      config = setup(
        settings.format,
        settings.rule,
        voted(seats, settings.map),
        seats.map((p, j) =>
          p.name === "Rookie" ? "Rookie " + (j + 1) : p.name,
        ),
      );
      grace = Date.now() + 60000;
      announce();
      ui.begin(config, 0);
    } else announce();
  }
  function remove(i) {
    const [p] = seats.splice(i, 1);
    times.delete(p.uid);
    if (config) back();
    else {
      for (const p of seats) {
        p.ready = false;
        delete p.again;
      }
      epoch++;
      announce();
    }
  }
  function receive(m) {
    if (
      stopped ||
      !m ||
      m.uid === uid ||
      typeof m.uid !== "string" ||
      !Number.isSafeInteger(m.n) ||
      m.n <= (seen.get(m.uid) || 0)
    )
      return;
    if (!host && lastHost && m.uid !== lastHost) return;
    seen.set(m.uid, m.n);
    if (host) {
      let id = seats.findIndex((p) => p.uid === m.uid);
      if (id < 0) {
        if (m.kind !== "hello") return;
        if (config || seats.length >= limit(settings.format)) {
          send({ kind: "full", to: m.uid });
          return;
        }
        id =
          seats.push({
            uid: m.uid,
            name: alias(m.name),
            ready: false,
            vote: null,
          }) - 1;
      }
      times.set(m.uid, Date.now());
      if (m.kind === "leave") {
        remove(id);
        return;
      }
      if (m.kind === "hello") {
        send({ kind: "echo", to: m.uid, t: m.echo });
        if (!config && epoch === m.epoch) {
          seats[id].ready = m.ready === true;
          seats[id].vote = validMap(m.vote) ? m.vote : null;
        }
        check();
      }
      if (m.epoch !== epoch || !config) return;
      if (m.kind === "controls") {
        if (m.loaded === true) loaded.add(m.uid);
        ui.input(id, m);
      }
      if (m.kind === "again" && latest?.phase === "over") {
        seats[id].again = true;
        checkRematch();
      }
      return;
    }
    if (m.to && m.to !== uid) return;
    if (m.kind === "full") return fail("This room is full or already playing.");
    if (m.kind === "ended") return fail("Host left the room.");
    if (m.kind === "list") {
      if (
        !Array.isArray(m.seats) ||
        !m.seats.some((p) => p.uid === uid) ||
        m.seats.length > 4 ||
        m.epoch < epoch
      )
        return;
      if (
        ![m.settings?.rule, m.settings?.format].every(valid) ||
        !validMap(m.settings?.map) ||
        (m.config && !validMap(m.config.map))
      )
        return;
      lastHost = m.uid;
      if (m.epoch !== epoch) {
        epoch = m.epoch;
        config = null;
        loaded.clear();
        grace = 0;
        again = false;
        self.ready = false;
        lobbyShown = "";
        ui.reset();
      }
      settings = m.settings;
      seats = m.seats;
      const id = seats.findIndex((p) => p.uid === uid);
      if (m.config && !config) {
        config = setup(
          settings.format,
          settings.rule,
          m.config.map,
          seats.map((p, j) =>
            alias(p.name) === "Rookie" ? "Rookie " + (j + 1) : alias(p.name),
          ),
        );
        grace = Date.now() + 60000;
        ui.begin(config, id);
      } else if (!config) report();
    }
    if (!lastHost || m.epoch !== epoch) return;
    deadline = Date.now() + 21000;
    if (m.kind === "echo")
      lastEcho = Math.max(1, Math.min(1500, Date.now() - m.t));
    if (m.kind === "world" && config) {
      if (!m.g.loading) grace = 0;
      ui.state(m.g);
    }
  }
  function checkRematch() {
    if (!seats.every((p) => p.again)) return;
    for (const p of seats) delete p.again;
    back();
  }
  function dial() {
    if (stopped) return;
    const dedicated = endpoint.endsWith(".workers.dev");
    const s = (socket = dedicated
      ? new WebSocket(
          endpoint +
            "/" +
            box.topic.split(":")[1] +
            "/squad/" +
            (host ? "h" : "g"),
        )
      : new WebSocket(endpoint, "mqtt"));
    const abort = setTimeout(() => s.close(), 6500);
    bus = (dedicated ? privateRelay : subscribe)(
      s,
      box.topic,
      host,
      uid,
      () => {
        if (s !== socket || stopped) return;
        clearTimeout(abort);
        linked = true;
        attempt = 0;
        announce();
      },
      (raw) => {
        incoming = incoming
          .then(() => box.read(raw))
          .then(receive)
          .catch(() => {});
      },
    );
    s.onerror = () => s.close();
    s.onclose = () => {
      clearTimeout(abort);
      if (stopped || s !== socket) return;
      linked = false;
      if (++attempt > 4) return fail("Relay unavailable. Try Direct for 1v1.");
      retry = setTimeout(dial, Math.min(3500, 450 * 2 ** attempt));
    };
  }
  function close() {
    if (stopped) return;
    if (connected()) {
      const ws = socket,
        transport = bus;
      box
        .seal({ uid, n: ++serial, epoch, kind: host ? "ended" : "leave" })
        .then((raw) => {
          if (ws.readyState === 1) transport.publish(raw);
        })
        .finally(() => ws.close());
    } else socket?.close();
    stopped = true;
    clearTimeout(retry);
    clearInterval(beat);
  }
  function fail(reason) {
    if (!stopped) {
      close();
      ui.error(reason);
    }
  }
  const beat = setInterval(() => {
    if (host && config && grace && !loading() && loaded.size < seats.length) {
      back();
      return;
    }
    if (!host && !loading() && Date.now() > deadline)
      return fail(
        lastHost ? "Host disconnected." : "No open room found. Check the link.",
      );
    if (host && !loading())
      for (let j = seats.length - 1; j > 0; j--)
        if (Date.now() - times.get(seats[j].uid) > 20000) remove(j);
    announce();
    if (!host && again) send({ kind: "again" });
  }, 1100);
  let again = false;
  envelope("cb04-" + key)
    .then((b) => {
      box = b;
      dial();
    })
    .catch(() => fail("Use the HTTPS game link to join."));
  return {
    kind: "party",
    rendered() {
      loaded.add(uid);
    },
    get waiting() {
      return seats.length - loaded.size;
    },
    refresh() {
      lobbyShown = "";
      report();
    },
    close,
    get ping() {
      return lastEcho;
    },
    partner(index) {
      if (
        !host ||
        config ||
        settings.format !== 1 ||
        ![1, 3].includes(index) ||
        !seats[2] ||
        !seats[index]
      )
        return;
      [seats[index], seats[2]] = [seats[2], seats[index]];
      back();
    },
    vote(v) {
      self.vote = v;
      if (host) check();
      else announce();
    },
    ready() {
      self.ready = !self.ready;
      if (host) check();
      else announce();
    },
    rematch() {
      if (host) {
        self.again = true;
        checkRematch();
      } else {
        again = true;
        send({ kind: "again" });
      }
    },
    send(m) {
      if (m.type === "state" && host) {
        if (!m.g.loading) grace = 0;
        latest = m.g;
        send({ kind: "world", g: m.g });
      } else if (m.type === "input" && !host)
        send({
          kind: "controls",
          ...m,
          ping: lastEcho,
          loaded: loaded.has(uid),
        });
    },
  };
}
