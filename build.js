import { mkdir, readdir, writeFile, copyFile } from "node:fs/promises";
const build = await Bun.build({
  entrypoints: ["src/main.js"],
  target: "browser",
  format: "iife",
  minify: true,
  // Resolve the worker through the same asset table in Pages and the single file build.
  plugins: [
    {
      name: "local-transcoder",
      setup(b) {
        b.onLoad({ filter: /KTX2Loader\.js$/ }, async ({ path }) => ({
          loader: "js",
          contents: (await Bun.file(path).text()).replace(
            /new URL\( '\.\.\/libs\/basis\/(basis_transcoder\.(?:js|wasm))', import.meta.url \).toString\(\)/g,
            (_, name) => JSON.stringify(name),
          ),
        }));
      },
    },
  ],
});
if (!build.success) throw new AggregateError(build.logs);
let js = await build.outputs[0].text();
const html = await Bun.file("index.html").text();
let css = await Bun.file("style.css").text();
const lic =
  (await Bun.file("node_modules/three/LICENSE").text()).replace(
    "Copyright ©",
    "meshoptimizer · Copyright (C) 2016-2026, by Arseny Kapoulkine\nThree.js · Copyright ©",
  ) +
  "\nBasis Universal transcoder · Binomial LLC\n" +
  (await Bun.file("assets/BASIS-LICENSE.txt").text());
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
const assets = await readdir("assets");
for (const f of assets) await copyFile("assets/" + f, "docs/" + f);
await mkdir("dist", { recursive: true });
const encode = async (name, type) =>
  "data:" +
  type +
  ";base64," +
  Buffer.from(await Bun.file("assets/" + name).arrayBuffer()).toString(
    "base64",
  );
for (const f of assets) {
  const type = {
    js: "text/javascript",
    wasm: "application/wasm",
    mp3: "audio/mpeg",
    gz: "application/gzip",
    glb: "model/gltf-binary",
    webp: "image/webp",
  }[f.split(".").pop()];
  if (!type || (!js.includes(f) && !css.includes(f))) continue;
  const data = await encode(f, type);
  js = js.replaceAll(f, () => data);
  css = css.replaceAll(f, () => data);
}
const offline = html
  .replace(
    '<link rel="stylesheet" href="style.css">',
    () => "<style>" + css + "</style>",
  )
  .replace(
    '<script src="game.js"></script>',
    () =>
      "<script>/*" +
      lic +
      "*/\n" +
      js.replaceAll("</script", "<\\/script") +
      "</script>",
  );
await writeFile("dist/Cold-Bore.html", offline);
