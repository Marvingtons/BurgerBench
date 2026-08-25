import { chromium } from "playwright";

/**
 * Hit-tests the rendered clip on a grid and reports the silhouette's width at
 * each height, normalised. Hit-testing respects clip-path, so this is what the
 * browser actually painted — not what the path says it should have.
 */

const URL = process.env.VERIFY_URL ?? "http://localhost:3412";

const run = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2550, height: 1300 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);

  const profile = await page.evaluate(() => {
    const win = document.querySelector(".hero-window");
    const r = win.getBoundingClientRect();
    const inside = (x, y) => {
      const el = document.elementFromPoint(x, y);
      return !!el && win.contains(el);
    };

    const rows = [];
    for (const t of [0.02, 0.1, 0.2, 0.3, 0.42, 0.5, 0.62, 0.7, 0.8, 0.9, 0.97]) {
      const y = r.top + r.height * t;
      let lo = null;
      let hi = null;
      for (let i = 0; i <= 400; i += 1) {
        const f = i / 400;
        if (inside(r.left + r.width * f, y)) {
          if (lo === null) lo = f;
          hi = f;
        }
      }
      rows.push({
        y: t,
        lo: lo === null ? null : +lo.toFixed(3),
        hi: hi === null ? null : +hi.toFixed(3),
        width: lo === null ? 0 : +(hi - lo).toFixed(3),
        // symmetric shapes have lo + hi === 1
        symmetryError: lo === null ? null : +(lo + hi - 1).toFixed(3),
      });
    }
    return { box: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) }, rows };
  });

  console.log(JSON.stringify(profile, null, 2));
  await browser.close();
};

run();
