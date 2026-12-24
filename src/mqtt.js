// Minimal MQTT 3.1.1 subset. Clean sessions, non-retained QoS 0 frames.
// Applications can replace this endpoint with their own compatible broker.
const utf = new TextEncoder();
const word = (s) => {
  const b = utf.encode(s);
  return [b.length >> 8, b.length & 255, ...b];
};
export function subscribe(ws, topic, host, client, joined, receive) {
  const feed = topic + (host ? "/h" : "/g"),
    target = topic + (host ? "/g" : "/h");
  const send = (type, body = []) => {
    let n = body.length;
    const header = [type];
    do {
      header.push((n & 127) | (n > 127 ? 128 : 0));
      n >>= 7;
    } while (n);
    ws.send(Uint8Array.from([...header, ...body]));
  };
  ws.binaryType = "arraybuffer";
  ws.onopen = () =>
    send(16, [...word("MQTT"), 4, 2, 0, 30, ...word("cb3" + client)]);
  let buffer = new Uint8Array();
  ws.onmessage = (e) => {
    const add = new Uint8Array(e.data);
    if (add.length + buffer.length > 131072) return ws.close();
    const bytes = new Uint8Array(buffer.length + add.length);
    bytes.set(buffer);
    bytes.set(add, buffer.length);
    buffer = bytes;
    while (buffer.length >= 2) {
      let n = 0,
        i = 1;
      do {
        if (i >= buffer.length) return;
        if (i > 4) return ws.close();
        n += (buffer[i] & 127) * 128 ** (i - 1);
      } while (buffer[i++] & 128);
      if (n > 65536) return ws.close();
      if (i + n > buffer.length) return;
      const kind = buffer[0],
        body = buffer.subarray(i, i + n);
      buffer = buffer.slice(i + n);
      if (kind === 32) {
        if (body[1] !== 0) return ws.close();
        send(130, [0, 1, ...word(feed), 0]);
      } else if (kind === 144) {
        if (body[2] !== 0) return ws.close();
        joined();
      } else if (kind === 48) {
        const len = body[0] * 256 + body[1],
          read = new TextDecoder();
        if (read.decode(body.subarray(2, 2 + len)) === feed)
          receive(read.decode(body.subarray(2 + len)));
      }
    }
  };
  return {
    publish: (value) => send(48, [...word(target), ...utf.encode(value)]),
    ping: () => send(192),
  };
}
export function privateRelay(ws, topic, host, client, joined, receive) {
  ws.onopen = joined;
  ws.onmessage = (e) => receive(e.data);
  return { publish: (value) => ws.send(value), ping: () => {} };
}
