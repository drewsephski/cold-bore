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
  await click("#settingsBtn");
  await p.locator("#quality").selectOption({ index: 2 });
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
