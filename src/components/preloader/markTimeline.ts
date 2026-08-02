import type { Step } from "@/lib/gsap";
import { weightFor } from "@/components/brand/benchMarkGeometry";

/**
 * The preloader draws the mark, then hands it to the header.
 *
 * Beat one: the three bench slats draw left to right, staggered. Beat two: the
 * burger's four open strokes draw on over them. Beat three: the patty line
 * flickers once, like a tube light finding its current. Beat four: the whole
 * mark flies into the header's logo slot while the cream panel wipes up off
 * the page on the site's torn edge.
 *
 * Budget is 2.2s end to end; the beats below land at ~2.05s.
 */

const SLAT_DRAW = 0.42;
const SLAT_STAGGER = 0.06;
const BURGER_DRAW = 0.6;
const BURGER_STAGGER = 0.05;
const FLIGHT = 0.62;

/** Played at the pace it was choreographed at. Raise to shorten. */
export const PLAYBACK_RATE = 1;

/** Tallest the torn edge gets (TornDivider is 9px, 13px from sm up). */
const TEAR_HEIGHT = 13;

/**
 * A stroke drawing itself on. `strokeDasharray` is carried in both the from
 * and the to vars deliberately: anything present in `from` but missing from
 * `to` gets tweened back to its pre-tween value, which would unpick the dash
 * pattern as the line draws.
 */
function draw(
  path: SVGPathElement,
  duration: number,
  at: number | string,
  ease = "power2.inOut",
): Step {
  const length = Math.ceil(path.getTotalLength());
  return {
    target: path,
    // fromTo renders immediately even for tweens further down the timeline, so
    // every stroke is dashed to invisible before the first frame paints.
    from: { opacity: 1, strokeDasharray: length, strokeDashoffset: length },
    to: { opacity: 1, strokeDasharray: length, strokeDashoffset: 0, duration, ease },
    at,
  };
}

function paths(root: Element, selector: string): SVGPathElement[] {
  return Array.from(root.querySelectorAll<SVGPathElement>(selector));
}

export function buildDraw(root: Element): Step[] {
  const slats = paths(root, '[data-mark="slat"]');
  const burger = paths(root, '[data-mark="burger"] > path');
  const patty = paths(root, '[data-mark="patty"]');

  return [
    ...slats.map((slat, i) => draw(slat, SLAT_DRAW, i * SLAT_STAGGER, "power1.inOut")),

    // Bites into the slats' tail so the mark reads as one gesture, not two.
    ...burger.map((path, i) => draw(path, BURGER_DRAW, 0.3 + i * BURGER_STAGGER)),

    // The flicker. One dip, fast down and slower up — a hesitation, not a blink.
    { target: patty, to: { opacity: 0.22, duration: 0.08, ease: "power1.in" }, at: 1.12 },
    { target: patty, to: { opacity: 1, duration: 0.18, ease: "power1.out" } },
  ];
}

/**
 * Measures the header's logo slot and returns the transform that lands the
 * preloader's mark exactly on it. Both marks are the same square viewBox, so
 * matching the boxes matches the artwork — including the stroke weight, which
 * scales with the transform.
 *
 * Deferred until the tween starts rather than computed up front: by then the
 * display font has swapped and the header has settled at its final height.
 */
function flipTo(mark: Element, slot: Element) {
  let cached: { dx: number; dy: number; scale: number; strokeWidth: number } | null = null;
  return () => {
    if (cached) return cached;
    const from = mark.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const scale = to.width / from.width;
    cached = {
      dx: to.left + to.width / 2 - (from.left + from.width / 2),
      dy: to.top + to.height / 2 - (from.top + from.height / 2),
      scale,
      // A CSS transform scales strokes along with everything else, so the
      // poster weight would land as a 0.5px thread beside a header mark drawn
      // at LINE_PX. Tweening the stroke to the weight the header itself uses
      // makes the two ends of the morph the same line: the rendered width
      // works out to sw x to.width / 40 once the scale is folded in, so the
      // box it started from drops out of the sum entirely.
      strokeWidth: weightFor(to.width),
    };
    return cached;
  };
}

/**
 * The hand-off. The mark flies into the header while the panel behind it wipes
 * up off the screen, uncovering the page along the same torn edge every
 * section break on the site uses.
 *
 * The page's own intro fires as the wipe starts rather than after it, so the
 * hero is already moving when the tear passes over it. `y` clears the extra
 * height of the torn edge hanging below the panel; `yPercent` alone would
 * leave it as a sliver at the top of the viewport.
 */
export function buildHandoff(
  backdrop: Element,
  mark: Element,
  onReveal: () => void,
): Step[] {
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
    at: "<0.06",
  };

  // No header on this route, or it never rendered: fall back to the mark
  // simply lifting away. Nothing about the reveal depends on the flight.
  if (!slot) {
    return [
      { target: mark, to: { y: -24, opacity: 0, duration: 0.3, ease: "power2.in" }, at: 1.36 },
      wipe,
    ];
  }

  const flip = flipTo(mark, slot);
  return [
    {
      target: mark,
      to: {
        x: () => flip().dx,
        y: () => flip().dy,
        scale: () => flip().scale,
        strokeWidth: () => flip().strokeWidth,
        transformOrigin: "50% 50%",
        duration: FLIGHT,
        ease: "power3.inOut",
      },
      at: 1.36,
    },
    wipe,
  ];
}
