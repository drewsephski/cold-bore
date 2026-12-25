// Only user-facing controls and the live canvas accessibility label are used.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base = "https://drewsephski.github.io/cold-bore/?v=f30c588";
const format = Number(process.argv[2] || 0);
const count = [2, 4, 3][format],
  browsers = [],
  pages = [],
  errors = [];
async function open() {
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
  const page = await b.newPage({
    viewport: { width: 790, height: 510 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && /shader|WebGL|TypeError/i.test(msg.text()))
      errors.push(msg.text().slice(0, 450));
  });
  page.setDefaultTimeout(45000);
  pages.push(page);
  return page;
}
try {
  const [h, ...guests] = await Promise.all(Array.from({ length: count }, open));
  await h.goto(base);
  await h.getByRole("button", { name: /private match/i }).click();
  await h.locator("#callsign").fill("Host");
  for (const k of ["format", "rules", "stage"]) {
    if (k === "rules") await h.locator("#rules .trigger").click();
    await h
      .locator("#" + k + ' [data-opt="' + (k === "stage" ? 3 : format) + '"]')
      .click();
  }
  await h.locator("#go").click();
  await h.locator("#share").click();
  const link = await h.evaluate(() => navigator.clipboard.readText());
  assert.ok(link.startsWith(base + "#") && link.length === base.length + 21);
  await Promise.all(
    guests.map(async (p, i) => {
      await p.goto(link);
      await p.locator("#callsign").fill("Guest " + (i + 1));
      await p.locator("#join").click();
      await p.locator("#roster").waitFor();
    }),
  );
  await Promise.all(
    pages.map((p) =>
      p
        .locator("#roster")
        .getByText(/Guest/)
        .nth(count - 2)
        .waitFor(),
    ),
  );
  console.log("All " + count + " seats joined from clipboard invite");
  if (format === 1) {
    const next = await h.locator(".seat span").nth(1).textContent();
    await h.locator(".seat .key").first().click();
    await Promise.all(
      pages.map((p) =>
        p
          .locator(".seat span")
          .nth(2)
          .filter({ hasText: next.split("·").at(-1).trim() })
          .waitFor(),
      ),
    );
    console.log("Host changed teams, all browsers agree");
  }
  if (format === 0) {
    const p = guests[0];
    await p.locator("#warmup").click();
    await p.locator('#world[aria-label*="Practice range"]').waitFor();
    await p.keyboard.press("Backslash");
    await p.locator('#world[aria-label*="TRACKPAD"]').waitFor();
    await p.keyboard.press("Space");
    await p.keyboard.press("f");
    await p.locator('#world[aria-label*="1 shots"]').waitFor();
    await p.keyboard.press("Escape");
    await p.locator("#roster").waitFor();
    console.log(
      "Practice, trackpad switch, shot and return to roster confirmed",
    );
  }
  await Promise.all(guests.map((p) => p.locator("#go").click()));
  await h
    .locator(".seat.ready")
    .nth(count - 2)
    .waitFor();
  await h.locator("#go").click();
  const match = (p, ammo) =>
    p
      .locator(
        '#world[data-seats="' +
          count +
          '"][data-format="' +
          format +
          '"][data-rule="' +
          format +
          '"][aria-label*="live, M-24, ' +
          ammo +
          ' rounds"]',
      )
      .waitFor({ timeout: 145000 });
  await Promise.all(pages.map((p) => match(p, 5)));
  console.log("All seats live, format " + format);
  const guest = guests.at(-1);
  await guest.keyboard.press("Space");
  await guest.bringToFront();
  await guest.keyboard.press("f");
  await match(guest, 4);
  assert.deepEqual(errors, []);
  console.log("Guest shot acknowledged by host over encrypted room");
} catch (e) {
  for (const p of pages)
    console.error(
      await p.locator("#world").evaluate((el) => ({ ...el.dataset })),
      await p.locator("h2,#notice,#connectionIssue,#roster").allTextContents(),
      await p.locator("#world").getAttribute("aria-label"),
    );
  console.error(errors);
  throw e;
} finally {
  await Promise.all(browsers.map((b) => b.close()));
}
