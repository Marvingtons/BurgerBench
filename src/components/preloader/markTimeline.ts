import type { Step } from "@/lib/gsap";

/**
 * The preloader builds the logo the way the kitchen builds the burger.
 *
 * The bench is set first, from the outside in. The bottom bun goes down on it,
 * the patty bars drop and settle, the sauce lands with a little overshoot, and
 * the crown comes down last. Only then does the name arrive. Finally the whole
 * thing flies into the header's emblem slot.
 *
 * Filled artwork, so this is transforms and opacity and nothing else: no path
 * morphing, no stroke tricks, no filters.
 *
 * Every beat starts before the one before it has settled. That overlap is the
 * whole reason it reads as one continuous build rather than a list of moves
 * waiting their turn, and it is what lets the sequence land in 1.5s without
 * feeling rushed.
 */

const FLIGHT = 0.42;

/** Played at the pace it was choreographed at. Raise to shorten. */
export const PLAYBACK_RATE = 1;

/** Tallest the torn edge gets (TornDivider is 9px, 13px from sm up). */
const TEAR_HEIGHT = 13;

function parts(root: Element, selector: string): SVGElement[] {
  return Array.from(root.querySelectorAll<SVGElement>(selector));
}

export function buildStack(root: Element, onPrepare: () => void): Step[] {
  const frameTop = parts(root, '[data-part="frame-top"]');
  const frameLeft = parts(root, '[data-part="frame-left"]');
  const frameRight = parts(root, '[data-part="frame-right"]');
  const frameBottom = parts(root, '[data-part="frame-bottom"]');
  const cue = { v: 0 };

  return [
    /* 1. 0.00–0.25 — the table is set. Bands close vertically, sides slide in. */
    {
      target: frameTop,
      from: { y: -16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
      at: 0,
    },
    {
      target: frameLeft,
      from: { x: -24, opacity: 0 },
      to: { x: 0, opacity: 1, duration: 0.22, stagger: 0.04, ease: "power3.out" },
      at: 0.04,
    },
    {
      target: frameRight,
      from: { x: 24, opacity: 0 },
      to: { x: 0, opacity: 1, duration: 0.22, stagger: 0.04, ease: "power3.out" },
      at: 0.04,
    },
    {
      target: frameBottom,
      from: { y: 16, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.22, ease: "power3.out" },
      at: 0.1,
    },

    /* 2. 0.15–0.35 — the bottom bun goes down on it. */
    {
      target: "#bottom-bun",
      from: { y: 18, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.2, ease: "power3.out" },
      at: 0.15,
    },

    /* 3. 0.28–0.50 — the patty bars drop and take the weight. */
    {
      target: "#patty-bars > *",
      from: { y: -14, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.17, stagger: 0.03, ease: "power3.out" },
      at: 0.28,
    },
    {
      target: "#patty-bars",
      to: { scaleY: 1.12, duration: 0.06, transformOrigin: "50% 100%", ease: "power2.out" },
      at: 0.4,
    },
    {
      target: "#patty-bars",
      to: { scaleY: 1, duration: 0.1, transformOrigin: "50% 100%", ease: "power3.out" },
    },

    /* 4. 0.42–0.58 — the sauce lands, and bounces once. Softer than the
          crown's landing, because it hangs rather than drops. */
    {
      target: "#drip",
      from: { y: -10, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.16, ease: "back.out(1.7)" },
      at: 0.42,
    },

    /* 5. 0.52–0.72 — the crown comes down and the build is done. */
    {
      target: "#top-bun",
      from: { y: -22, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.18, ease: "power4.out" },
      at: 0.52,
    },
    {
      target: "#top-bun",
      to: { scaleY: 0.94, duration: 0.05, transformOrigin: "50% 100%", ease: "power2.out" },
      at: 0.62,
    },
    {
      target: "#top-bun",
      to: { scaleY: 1, duration: 0.09, transformOrigin: "50% 100%", ease: "power3.out" },
    },

    /*
     * 6. 0.65–0.95 — the name arrives. These are letterforms drawn as paths,
     * so there is no tracking to animate; a hair of scaleX off centre does the
     * same job to the eye and touches no path data.
     */
    {
      target: "#word-top",
      from: { scaleX: 1.03, opacity: 0 },
      to: { scaleX: 1, opacity: 1, duration: 0.28, transformOrigin: "50% 50%", ease: "power3.out" },
      at: 0.65,
    },
    {
      target: "#word-bottom",
      from: { scaleX: 1.03, opacity: 0 },
      to: { scaleX: 1, opacity: 1, duration: 0.28, transformOrigin: "50% 50%", ease: "power3.out" },
      at: 0.7,
    },

    /*
     * 7. 0.95–1.05 — the hold, and the page measures itself behind the
     * curtain. The overlay is still opaque here, so the hero can settle its
     * layout, refresh its triggers and land on its rest state without anyone
     * watching it happen.
     */
    {
      target: cue,
      to: { v: 1, duration: 0.1, onStart: onPrepare },
      at: 0.95,
    },
  ];
}

/**
 * Maps the preloader's emblem onto the header's.
 *
 * The header carries the emblem alone, so the flight is measured off the
 * emblem group rather than the whole lockup, and the transform origin is that
 * group's centre inside the svg. The wordmarks fade during the flight, so
 * where they end up doesn't matter.
 *
 * Deferred until the tween starts rather than computed up front: by then the
 * display font has swapped and the header has settled at its final height.
 */
function flipTo(logo: Element, emblem: Element, slot: Element) {
  let cached: { x: number; y: number; scale: number; origin: string } | null = null;
  return () => {
    if (cached) return cached;
    const svg = logo.getBoundingClientRect();
    const from = emblem.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    cached = {
      x: to.left + to.width / 2 - (from.left + from.width / 2),
      y: to.top + to.height / 2 - (from.top + from.height / 2),
      scale: to.width / from.width,
      origin: `${from.left - svg.left + from.width / 2}px ${from.top - svg.top + from.height / 2}px`,
    };
    return cached;
  };
}

/**
 * The hand-off. The lockup flies into the header while the panel behind it
 * wipes up off the screen, uncovering the page along the same torn edge every
 * section break on the site uses.
 *
 * The page's own intro fires as the wipe starts rather than after it, so the
 * hero is already moving when the tear passes over it. `y` clears the extra
 * height of the torn edge hanging below the panel; `yPercent` alone would
 * leave it as a sliver at the top of the viewport.
 */
export function buildHandoff(
  backdrop: Element,
  logo: Element,
  onReveal: () => void,
): Step[] {
  const emblem = logo.querySelector("#emblem");
  const slot = document.querySelector("[data-bb-logo]");

  const wipe: Step = {
    target: backdrop,
    to: {
      yPercent: -100,
      y: -TEAR_HEIGHT - 1,
      duration: FLIGHT,
      ease: "power3.inOut",
      onStart: onReveal,
    },
    at: "<0.04",
  };

  // No header on this route, or it never rendered: fall back to the lockup
  // simply lifting away. Nothing about the reveal depends on the flight.
  if (!slot || !emblem) {
    return [
      { target: logo, to: { y: -24, opacity: 0, duration: 0.3, ease: "power2.in" }, at: 1.05 },
      wipe,
    ];
  }

  const flip = flipTo(logo, emblem, slot);

  return [
    // 8. 1.05–1.50 — the name goes first, so the emblem lands alone on the
    // header's, then the whole lockup flies.
    {
      target: ["#word-top", "#word-bottom"],
      to: { opacity: 0, duration: 0.15, ease: "power2.in" },
      at: 1.05,
    },
    {
      target: logo,
      to: {
        x: () => flip().x,
        y: () => flip().y,
        scale: () => flip().scale,
        transformOrigin: () => flip().origin,
        duration: FLIGHT,
        ease: "power3.inOut",
      },
      at: 1.05,
    },
    wipe,
  ];
}
