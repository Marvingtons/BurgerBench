"use client";

/**
 * The hand-off between the preloader and the page.
 *
 * The overlay covers the site for a few seconds, so anything that animates in
 * on mount plays out of sight and is over before it is ever visible. Those
 * animations wait on `onPageReveal` instead, and the preloader releases them
 * as its panel wipes away — so the page is already in motion behind the tear.
 *
 * Deliberately knows nothing about GSAP or React; it is a one-shot latch.
 */

type Listener = () => void;

let revealed = false;
const waiting = new Set<Listener>();

let prepared = false;
const preparing = new Set<Listener>();

/**
 * Fires one beat before the reveal, while the overlay is still up.
 *
 * Anything that has to measure the page measures here. Doing it as the curtain
 * lifts means the first thing anyone sees is the hero mid-measurement; doing it
 * behind the curtain means the layout has already settled by the time it is
 * uncovered. Idempotent.
 */
export function preparePage(): void {
  if (prepared) return;
  prepared = true;
  for (const listener of preparing) listener();
  preparing.clear();
}

/** Runs `listener` at the prepare beat, or immediately if it has passed. */
export function onPreparePage(listener: Listener): () => void {
  if (prepared) {
    listener();
    return () => {};
  }
  preparing.add(listener);
  return () => {
    preparing.delete(listener);
  };
}

/** Opens the latch. Idempotent — every later call is a no-op. */
export function revealPage(): void {
  if (revealed) return;
  revealed = true;
  // Every path that reaches the reveal without going through the preloader's
  // hold still needs the measure to have happened.
  preparePage();
  for (const listener of waiting) listener();
  waiting.clear();
}

/**
 * Runs `listener` when the page is revealed, or immediately if it already has
 * been (repeat visits, reduced motion, a route the preloader skipped).
 * Returns an unsubscribe.
 */
export function onPageReveal(listener: Listener): () => void {
  if (revealed) {
    listener();
    return () => {};
  }
  waiting.add(listener);
  return () => {
    waiting.delete(listener);
  };
}

/*
 * Backstop. Nothing may sit invisible forever because the preloader failed to
 * mount, threw, or never rendered on some route. Set well past the preloader's
 * own 6s failsafe so it only ever fires if that one didn't.
 */
if (typeof window !== "undefined") {
  setTimeout(revealPage, 8000);
}
