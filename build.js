import { mkdir, writeFile, copyFile } from "node:fs/promises";
const build = await Bun.build({
  entrypoints: ["src/main.js"],
  target: "browser",
  format: "iife",
  minify: true,
});
if (!build.success) throw new AggregateError(build.logs);
let js = await build.outputs[0].text();
const html = await Bun.file("index.html").text();
const css = await Bun.file("style.css").text();
const lic = await Bun.file("node_modules/three/LICENSE").text();
await mkdir("docs", { recursive: true });
// Invalidate browser caches when publishing a new script or stylesheet.
const page = html
  .replace('src="game.js"', 'src="game.js?v=' + Bun.hash(js).toString(16) + '"')
  .replace(
    'href="style.css"',
    'href="style.css?v=' + Bun.hash(css).toString(16) + '"',
  );
await writeFile("docs/index.html", page);
await writeFile("docs/style.css", css);
await writeFile("docs/game.js", "/* Three.js\n" + lic + "*/\n" + js);
for (const f of [
  "concrete.webp",
  "kit.glb.gz",
  "tile0.webp",
  "tile1.webp",
  "tile2.webp",
  "tile3.webp",
  "summit.webp",
  "wind.mp3",
  "ridge.webp",
  "zero.mp3",
  "field.mp3",
  "cover.webp",
])
  await copyFile("assets/" + f, "docs/" + f);
await mkdir("dist", { recursive: true });
const encode = async (name, type) =>
  "data:" +
  type +
  ";base64," +
  Buffer.from(await Bun.file("assets/" + name).arrayBuffer()).toString(
    "base64",
  );
const awaitCover = await encode("cover.webp", "image/webp");
for (const asset of [
  "kit.glb.gz",
  "tile0.webp",
  "tile1.webp",
  "tile2.webp",
  "tile3.webp",
  "summit.webp",
  "wind.mp3",
])
  js = js.replaceAll(
    asset,
    await encode(
      asset,
      asset.endsWith("mp3")
        ? "audio/mpeg"
        : asset.endsWith("gz")
          ? "application/gzip"
          : "image/webp",
    ),
  );
const offline = html.replace(
  '<link rel="stylesheet" href="style.css">',
  () => "<style>" + css.replace("cover.webp", awaitCover) + "</style>",
);
function inline() {
  return offline.replace(
    '<script src="game.js"></script>',
    () =>
      "<script>/*" +
      lic +
      "*/\n" +
      js
        .replaceAll(
          "kit.glb.gz",
          "tile0.webp",
          "tile1.webp",
          "tile2.webp",
          "tile3.webp",
          "summit.webp",
          "wind.mp3",
          "ridge.webp",
          ridge,
        )
        .replaceAll("concrete.webp", stone)
        .replaceAll("zero.mp3", zero)
        .replaceAll("field.mp3", sound)
        .replaceAll("</script", "<\\/script") +
      "</script>",
  );
}
const ridge = await encode(
    "kit.glb.gz",
    "tile0.webp",
    "tile1.webp",
    "tile2.webp",
    "tile3.webp",
    "summit.webp",
    "wind.mp3",
    "ridge.webp",
    "image/webp",
  ),
  stone = await encode("concrete.webp", "image/webp");
const zero = await encode("zero.mp3", "audio/mpeg");
const sound = await encode("field.mp3", "audio/mpeg");
await writeFile("dist/Cold-Bore.html", inline());
