// Optional, single-process transport used only by the bundled LAN server.
// WebRTC remains the default on Pages and in the portable build.
export function relay(url, invite, ready, open, data, error) {
  const socket = new WebSocket(url);
  let closed = false;
  function fail(reason) {
    if (!closed) {
      close();
      error(reason);
    }
  }
  const timeout = setTimeout(() => fail("Room server timed out."), 12000);
  function close() {
    closed = true;
    clearTimeout(timeout);
    socket.close();
  }
  function send(msg) {
    if (socket.readyState === 1) socket.send(JSON.stringify(msg));
  }
  socket.onopen = () => send({ room: invite });
  socket.onmessage = ({ data: raw }) => {
    const msg = JSON.parse(raw);
    if (msg.roomStatus === "waiting") {
      clearTimeout(timeout);
      ready(msg.key);
    } else if (msg.roomStatus === "connected") {
      clearTimeout(timeout);
      open();
    } else if (msg.roomStatus === "unavailable")
      fail("Room unavailable. Check your code.");
    else data(msg);
  };
  socket.onclose = () =>
    fail("Connection closed. Host a new match to play again.");
  socket.onerror = () => fail("Room server unavailable.");
  return { send, close };
}
