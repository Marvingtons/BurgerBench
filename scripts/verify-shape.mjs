import { chromium } from "playwright";

/**
 * Isolates the clip shape from the footage.
 *
 * Screenshots the live window with a flat fill behind it, beside a reference
 * box carrying the same clip-path, so the silhouette can be read without dark
 * video in the way.
 */

const URL = process.env.VERIFY_URL ?? "http://localhost:3412";

const run = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2550, height: 1300 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);

  const info = await page.evaluate(() => {
    const win = document.querySelector(".hero-window");
    const media = document.querySelector(".hero-window__media");
    const keyline = document.querySelector("[data-hero-keyline]");

    // Flat fill instead of footage.
    media.querySelectorAll("video, img, span").forEach((n) => n.remove());
    media.style.background = "#c98a2d";

    const r = win.getBoundingClientRect();

    // A reference box with the same clip, same size, on the cream column.
    const ref = document.createElement("div");
    ref.style.cssText =
      `position:fixed;left:80px;top:${r.top}px;width:${r.width}px;height:${r.height}px;` +
      `background:#211a14;clip-path:url(#bb-burger-window);z-index:9999`;
    document.body.appendChild(ref);

    const kr = keyline?.getBoundingClientRect();
    return {
      windowRect: { w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      keylineIsChildOfClippedWindow: win.contains(keyline),
      keylineRect: kr ? { w: +kr.width.toFixed(1), h: +kr.height.toFixed(1) } : null,
      keylineVisible: kr ? kr.width > 0 && getComputedStyle(keyline).display !== "none" : false,
    };
  });

  console.log(JSON.stringify(info, null, 2));
  await page.screenshot({ path: "verify-shape.png" });
  await browser.close();
};

run();
