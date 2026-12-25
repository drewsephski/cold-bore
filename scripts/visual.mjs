import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  ...(process.env.CHROME
    ? { executablePath: process.env.CHROME }
    : { channel: "chrome" }),
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1120, height: 686 } });
const errors = [];
p.on("pageerror", (e) => {
  console.log("exception", e);
  errors.push(e);
});
p.on("console", (m) => {
  if (["error", "warning"].includes(m.type()))
    console.log(m.text().slice(0, 460));
  if (m.type() === "error") errors.push(m.text());
});
const click = (s) => p.locator(s).click();
const shot = async (name) => {
  await p.waitForTimeout(1100);
  await p.screenshot({ path: "dist/" + name + ".jpg", quality: 90 });
  console.log(name);
};
try {
  await p.goto(process.env.GAME || "http://localhost:5050/");
  await p
    .locator('body[data-kit="full"]')
    .waitFor({ state: "attached", timeout: 17000 });
  await shot("home");
  await click("#help");
  await click("#bind");
  await click("#back");
  await click("#back");
  assert.equal(await p.locator("body").getAttribute("data-operator"), "sierra");
  assert.equal(await p.locator("select").count(), 0);
  await click("#locker");
  await click("#nextGun");
  await click("#nextGun");
  await shot("armory");
  await click("#back");
  await click("[data-go=duel]");
  await shot("maps");
  await click("#rules .trigger");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  assert.equal(await p.locator("#rules").getAttribute("data-index"), "1");
  await click("#back");
  await click("#settingsBtn");
  await click('#quality [data-opt="2"]');
  await shot("settings");
  await click("#metrics .switch");
  assert.equal(
    await p.locator("#metrics .switch").getAttribute("aria-checked"),
    "true",
  );
  await click("#metrics .switch");
  await click('[data-page="Controls"]');
  await click('#device [data-opt="1"]');
  await click('[data-page="Graphics"]');
  await click("#benchmark");
  await p.locator("#applyPreset").waitFor({ timeout: 100000 });
  await shot("results");
  await click("#back");
  await click("#back");
  await click("#career");
  await shot("operator");
  await click("#back");
  await click("[data-go=duel]");
  await click("#training");
  await p.locator('#world[aria-label*="Practice"]').waitFor();
  await shot("range");
  await p.keyboard.press("Space");
  await shot("scope");
  await p.keyboard.press("v");
  await p.keyboard.press("b");
  await p.locator('#world[data-optic="12x Duplex"]').waitFor();
  await shot("duplex");
  await p.keyboard.press("f");
  await p.locator('#world[aria-label*="1 shots"]').waitFor();
  await shot("cycle");
  await p.keyboard.press("Escape");
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
