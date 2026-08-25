import { chromium } from "playwright";

/** Screenshots the pages that just got photography, for review. */

const URL = process.env.VERIFY_URL ?? "http://localhost:3000";

const SHOTS = [
  { path: "/", name: "shot-home-signature.png", scrollTo: "[data-card]" },
  { path: "/menu", name: "shot-menu-thumbs.png", scrollTo: "[data-menu-item]" },
];

const run = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const shifts = [];

  for (const shot of SHOTS) {
    await page.goto(URL + shot.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(3200);

    // Cumulative layout shift, with the images actually loading.
    await page.evaluate(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    });

    const target = await page.$(shot.scrollTo);
    if (target) await target.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);

    const cls = await page.evaluate(() => window.__cls ?? 0);
    shifts.push({ path: shot.path, cls: +cls.toFixed(4) });
    await page.screenshot({ path: shot.name });
  }

  console.log(JSON.stringify({ layoutShift: shifts }, null, 2));
  await browser.close();
};

run();
