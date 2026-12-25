// Exercise the production bundle and Internet relay via two independent Chrome profiles.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browsers = [],
  pages = [],
  errors = [];
const base = "http://127.0.0.1:5050/";
async function player() {
  const b = await chromium.launch({
    channel: "chrome",
    args: [
      "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
    ],
  });
  browsers.push(b);
  const p = await b.newPage({ viewport: { width: 880, height: 570 } });
  pages.push(p);
  p.on("pageerror", (e) => errors.push(e.message));
  return p;
}
const playing = (page, weapon, ammo) =>
  page
    .locator(
      '#world[aria-label*="Bank heist, round 1, live, ' +
        weapon +
        ", " +
        ammo +
        ' rounds"]',
    )
    .waitFor({ timeout: 55000 });
try {
  const [host, guest] = await Promise.all([player(), player()]);
  await host.goto(base);
  await host.getByRole("button", { name: /private match/i }).click();
  await host.locator("#mode").selectOption({ index: 1 });
  await host.locator("#go").click();
  const key = await host.locator("#invite").inputValue();
  assert.match(key, /^[A-Z2-9]{16}$/);
  console.log("Room opened");
  await guest.goto(base + "#" + key);
  assert.ok((await guest.locator("#code").inputValue()) === key);
  await guest.locator("#join").click();
  await host.getByText(/you start as the robber/i).waitFor();
  await guest.getByText(/you start as the hunter/i).waitFor();
  await guest.locator('[data-slot="2"]').click();
  await guest.getByRole("button", { name: /ready up/i }).click();
  await host
    .locator("#peerStatus")
    .filter({ hasText: /^ready$/i })
    .waitFor();
  await host.getByRole("button", { name: /ready up/i }).click();
  console.log("Joined by invite, opposite roles, both ready");
  await Promise.all([playing(host, "AR-15", 30), playing(guest, "M-24", 5)]);
  await guest.bringToFront();
  await guest.keyboard.press("f");
  await playing(guest, "M-24", 4);
  await host.bringToFront();
  await host.keyboard.press("f");
  await playing(host, "AR-15", 29);
  await guest.keyboard.press("2");
  await playing(guest, "Pistol", 15);
  for (const p of pages) assert.ok(await p.locator("#ui").isHidden());
  assert.deepEqual(errors, []);
  console.log(
    "Both browsers playing, both shots and guest weapon switch confirmed",
  );
} catch (e) {
  for (const p of pages)
    console.error(
      await p.locator("#world").evaluate((el) => ({ ...el.dataset })),
      await p.locator("#world").getAttribute("aria-label"),
      await p.locator("h2,#notice,#connectionIssue").allTextContents(),
    );
  console.error(errors);
  throw e;
} finally {
  await Promise.all(browsers.map((b) => b.close()));
}
