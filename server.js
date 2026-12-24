import "./build.js";
const server = Bun.serve({
  hostname: "0.0.0.0",
  port: process.env.PORT || 4173,
  fetch(req) {
    const file = new URL(req.url).pathname.slice(1) || "index.html";
    if (
      ![
        "index.html",
        "game.js",
        "style.css",
        "cover.webp",
        "field.mp3",
      ].includes(file)
    )
      return new Response("Not found", { status: 404 });
    return new Response(Bun.file("docs/" + file));
  },
});
console.log("Cold Bore • http://localhost:" + server.port);
