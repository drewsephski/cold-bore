import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 800, height: 600 },
    offline: true,
  });
  const errors = [];
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.error(err.message.slice(0, 220));
  });
  p.on("console", (msg) => {
    if (["error", "warning"].includes(msg.type()))
      console.log(msg.text().slice(0, 220));
  });
  await p.goto(pathToFileURL("dist/Cold-Bore.html").href);
  await p
    .locator("body[data-kit=full][data-operator=sierra]")
    .waitFor({ state: "attached" });
  await p.locator("#help").click();
  await p.locator("#back").click();
  await p.locator("[data-go=heist]").click();
  await p.keyboard.press("4");
  await p.locator('[data-slot="3"][aria-pressed=true]').waitFor();
  await p.locator("#go").click();
  await p.locator('#world[aria-label*="Draco"]').waitFor({ timeout: 60000 });
  assert.deepEqual(errors, []);
  console.log(
    "Offline file loaded its operator, settings and heist loadout without network",
  );
} finally {
  await browser.close();
}
