import { chromium } from "playwright";

/**
 * Drives real Chrome against a real build and checks that the hero composes.
 *
 * The hero is static, so there is exactly one state to assert — but the
 * failures this exists to catch were intermittent, so every width is loaded
 * fresh three times over rather than once.
 *
 * Exits non-zero on any assertion failure. Run it before a demo.
 */

const URL = process.env.VERIFY_URL ?? "http://localhost:3000";
const WIDTHS = (process.env.VERIFY_WIDTHS ?? "1440,1920,2550")
  .split(",")
  .map((w) => Number(w.trim()));
const LOADS = Number(process.env.VERIFY_LOADS ?? 3);
const ASPECT = 0.8;

const HEIGHT_FOR = { 1440: 900, 1920: 1080, 2550: 1300, 3440: 1440 };

/** Everything observable about the composed hero, in one round trip. */
const SAMPLE = () => {
  const win = document.querySelector(".hero-window");
  const med = document.querySelector(".hero-window__media");
  const keyline = document.querySelector("[data-hero-keyline]");
  if (!win || !med) return { missing: true };
  const s = getComputedStyle(win);
  return {
    aspect: +(win.offsetWidth / win.offsetHeight).toFixed(3),
    clip: s.clipPath === "none" ? "none" : "set",
    clipRaw: s.clipPath,
    mediaInWindow: med.parentElement === win,
    paintedW: Math.round(win.getBoundingClientRect().width),
    paintedH: Math.round(win.getBoundingClientRect().height),
    keylineOpacity: keyline ? +Number(getComputedStyle(keyline).opacity).toFixed(2) : null,
    // Nothing else on the page may carry a clip or a mask. A second one is a
    // leftover layer painting over the composition.
    rogues: [...document.querySelectorAll("body *")].filter((el) => {
      if (el === win) return false;
      const cs = getComputedStyle(el);
      const clipped = cs.clipPath && cs.clipPath !== "none" && cs.clipPath !== "inset(50%)";
      const masked = cs.maskImage && cs.maskImage !== "none";
      if (!clipped && !masked) return false;
      const rr = el.getBoundingClientRect();
      return rr.width > 0 && rr.height > 0;
    }).length,
  };
};

const failures = [];
const fail = (label, message) => failures.push(`${label}: ${message}`);

const check = (label, state) => {
  if (state.missing) return fail(label, "hero window not found");
  if (Math.abs(state.aspect - ASPECT) > 0.01) {
    fail(label, `aspect ${state.aspect}, expected ${ASPECT}`);
  }
  if (state.clip !== "set") fail(label, "mask missing on .hero-window");
  if (!state.mediaInWindow) fail(label, ".hero-window__media is not a child of the window");
  if (state.rogues > 0) fail(label, `${state.rogues} rogue clipped/masked element(s)`);
  if (!state.paintedW || !state.paintedH) fail(label, "window painted at zero size");
  if (state.keylineOpacity !== null && state.keylineOpacity < 0.9) {
    fail(label, `keyline opacity ${state.keylineOpacity}, expected visible`);
  }
};

const run = async () => {
  const browser = await chromium.launch();
  const results = [];

  for (const width of WIDTHS) {
    for (let load = 1; load <= LOADS; load += 1) {
      const context = await browser.newContext({
        viewport: { width, height: HEIGHT_FOR[width] ?? 1300 },
      });
      const page = await context.newPage();
      const errors = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
      await page.goto(URL, { waitUntil: "networkidle" });
      await page.waitForTimeout(3200); // preloader hand-off + entrance

      const label = `${width}px load ${load}`;
      const state = await page.evaluate(SAMPLE);
      check(label, state);
      if (errors.length) fail(label, `${errors.length} console error(s): ${errors[0]}`);

      // Scrolling must change nothing about the window: no pin, no scrub.
      await page.mouse.wheel(0, HEIGHT_FOR[width] ?? 1300);
      await page.waitForTimeout(600);
      const scrolled = await page.evaluate(SAMPLE);
      check(`${label} scrolled`, scrolled);

      if (load === 1) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(400);
        await page.screenshot({ path: `verify-hero-${width}.png` });
      }

      results.push({ width, load, ...state, consoleErrors: errors.length });
      await context.close();
    }
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 2));

  if (failures.length) {
    console.error(`\nFAIL (${failures.length}):\n  ` + failures.join("\n  "));
    process.exit(1);
  }
  console.error(`\nPASS — ${WIDTHS.length} widths x ${LOADS} fresh loads`);
};

run();
