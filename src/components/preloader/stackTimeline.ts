import type { Step } from "@/lib/gsap";

/**
 * The logo builds bottom to top in five beats — bun, patty, cheese, patty, bun
 * — each landing with a short squash and rebound. The badge fades in under it,
 * the whole stack settles, then the two wordmarks stagger in from opposite
 * directions and the lockup takes one small breath.
 */

/** Every layer falls for the same beat; only the distance and squash differ. */
const DROP = 0.38;
const SQUASH = 0.06;
const REBOUND = 0.22;

/**
 * Choreographed at demo pace, played a little faster on the page — the whole
 * thing has to clear in about three seconds. Raise to shorten, lower to relax.
 */
export const PLAYBACK_RATE = 1.35;

/** Tallest the torn edge gets (TornDivider is 9px, 13px from sm up). */
const TEAR_HEIGHT = 13;

/**
 * One layer landing: it drops in, compresses against what's under it, and
 * springs back. `squash` of 1 means no impact (the cheese drip, which hangs
 * rather than lands).
 */
function layer(
  target: Step["target"],
  fromY: number,
  squash: number,
  origin: string,
  at: number | string,
): Step[] {
  const drop: Step = {
    target,
    from: { y: fromY, opacity: 0 },
    to: { y: 0, opacity: 1, duration: DROP, ease: "power3.out" },
    at,
  };
  if (squash >= 1) return [drop];

  return [
    drop,
    {
      target,
      to: { scaleY: squash, duration: SQUASH, ease: "power2.in", transformOrigin: origin },
      // Bites into the last few frames of the fall so the impact reads as one move.
      at: ">-0.04",
    },
    {
      target,
      to: { scaleY: 1, duration: REBOUND, ease: "power2.out", transformOrigin: origin },
    },
  ];
}

export function buildStack(): Step[] {
  return [
    {
      target: '[data-bb="badge"]',
      from: { opacity: 0 },
      to: { opacity: 1, duration: 0.4, ease: "power1.out" },
      at: 0,
    },

    // Bottom bun rises into place; everything above it falls onto it.
    ...layer('[data-bb="bun-bottom"]', 48, 0.94, "50% 0%", "-=0.15"),
    ...layer('[data-bb="patty-lower"]', -46, 0.93, "50% 100%", "-=0.12"),
    ...layer('[data-bb="cheese"]', -44, 1, "50% 100%", "-=0.12"),
    ...layer('[data-bb="patty-upper"]', -50, 0.9, "50% 100%", "-=0.12"),
    ...layer('[data-bb="bun-top"]', -60, 0.94, "50% 100%", "-=0.12"),

    // The finished stack takes the weight of the top bun.
    {
      target: '[data-bb="burger"]',
      to: { scale: 0.985, duration: 0.08, ease: "power2.in", transformOrigin: "50% 90%" },
    },
    {
      target: '[data-bb="burger"]',
      to: { scale: 1, duration: 0.3, ease: "power2.out", transformOrigin: "50% 90%" },
    },

    // BURGER drops from above, BENCH rises from below, meeting at the mark.
    {
      target: '[data-bb="burger-word"] > *',
      from: { y: -10, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.32, stagger: 0.045, ease: "power2.out" },
      at: "-=0.25",
    },
    {
      target: '[data-bb="bench-word"] > *',
      from: { y: 10, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.32, stagger: 0.045, ease: "power2.out" },
      at: "<0.06",
    },

    { target: '[data-bb="logo"]', to: { scale: 1.015, duration: 0.14, ease: "power2.out" } },
    { target: '[data-bb="logo"]', to: { scale: 1, duration: 0.35, ease: "power2.out" } },
  ];
}

/**
 * The hand-off. The finished lockup lifts away, then the cream panel wipes up
 * off the screen — uncovering the page from the bottom on a torn edge, the
 * same tear every section break on the site uses.
 *
 * The page's own intro fires as the wipe starts rather than after it, so the
 * hero is already moving when the tear passes over it. `y` clears the extra
 * height of the torn edge hanging below the panel; `yPercent` alone would
 * leave it as a sliver at the top of the viewport.
 */
export function buildReveal(root: Element, onReveal: () => void): Step[] {
  return [
    {
      target: '[data-bb="logo"]',
      to: { y: -24, opacity: 0, duration: 0.32, ease: "power2.in" },
      at: "-=0.1",
    },
    {
      target: root,
      to: {
        yPercent: -100,
        y: -TEAR_HEIGHT - 1,
        duration: 0.75,
        ease: "power3.inOut",
        onStart: onReveal,
      },
      at: "-=0.18",
    },
  ];
}
