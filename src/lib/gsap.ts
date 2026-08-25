"use client";

/**
 * The only place in the app that imports GSAP.
 *
 * Components describe animations declaratively (arrays of steps) and never
 * touch the gsap object. Every helper here:
 *   - is a no-op-with-final-state when the user prefers reduced motion
 *   - returns a cleanup function that kills its own tweens and ScrollTriggers
 *   - is safe to call during SSR (returns a noop)
 */

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Animations must be applied before the browser paints, or content flashes in
 * at full opacity and then jumps to its start state. useLayoutEffect does that
 * but warns during SSR, so fall back to useEffect on the server.
 */
export const useGsapLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export const EASE = "power3.out";
export const DURATION = 0.8;

const noop = () => {};

let registered = false;

function core(): typeof gsap | null {
  if (typeof window === "undefined") return null;
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.defaults({ ease: EASE, duration: DURATION });
    registered = true;
  }
  return gsap;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A single declarative tween. `from`/`to` are plain style objects. */
export type Step = {
  /** Elements, a selector, or a plain object to drive a value through. */
  target: gsap.DOMTarget | object;
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  /** Timeline position — number (seconds) or relative string like "-=0.2". */
  at?: number | string;
  duration?: number;
  ease?: string;
};

type TimelineOptions = {
  /** Scope selector strings to this element. */
  scope?: Element | null;
  onComplete?: () => void;
  delay?: number;
  /** Playback multiplier — >1 plays the whole sequence faster. */
  timeScale?: number;
  /**
   * Holds the timeline on its opening frame until something says go. Receives
   * a `play` callback and returns an unsubscribe — `onPageReveal` fits it
   * directly. From-values still apply on creation, so the pose is set before
   * the first paint; only playback waits.
   *
   * Ignored under reduced motion, where the end state lands immediately.
   */
  startOn?: (play: () => void) => () => void;
};

/**
 * Builds and plays a timeline from declarative steps.
 * Reduced motion: applies every step's end state instantly, then onComplete.
 */
export function playTimeline(steps: Step[], opts: TimelineOptions = {}): () => void {
  const g = core();
  if (!g) return noop;

  if (prefersReducedMotion()) {
    applyFinalState(steps, opts.scope);
    opts.onComplete?.();
    return noop;
  }

  let unsubscribe: (() => void) | undefined;

  const ctx = g.context(() => {
    const tl = g.timeline({
      delay: opts.delay ?? 0,
      onComplete: opts.onComplete,
      paused: Boolean(opts.startOn),
    });
    steps.forEach((step) => addStep(tl, step));
    if (opts.timeScale) tl.timeScale(opts.timeScale);
    if (opts.startOn) unsubscribe = opts.startOn(() => tl.play());
  }, opts.scope ?? undefined);

  return () => {
    unsubscribe?.();
    ctx.revert();
  };
}

/**
 * Reveals elements matching `selector` as they scroll into view.
 * Elements are visible in CSS by default — this helper hides them first, so a
 * failed hydration or a reduced-motion user always sees the content.
 */
export function revealOnScroll(
  scope: Element | null,
  selector: string,
  opts: { y?: number; stagger?: number; start?: string; duration?: number } = {},
): () => void {
  const g = core();
  if (!g || !scope || prefersReducedMotion()) return noop;

  const ctx = g.context(() => {
    const targets = g.utils.toArray<HTMLElement>(selector);
    if (!targets.length) return;

    g.set(targets, { opacity: 0, y: opts.y ?? 28 });
    g.to(targets, {
      opacity: 1,
      y: 0,
      duration: opts.duration ?? DURATION,
      ease: EASE,
      stagger: opts.stagger ?? 0.08,
      scrollTrigger: {
        trigger: scope,
        start: opts.start ?? "top 82%",
        once: true,
      },
    });
  }, scope);

  return () => ctx.revert();
}

/**
 * Hairlines drawing themselves in as they scroll into view. Same contract as
 * revealOnScroll, but scaled rather than faded — a rule that fades reads as
 * out of focus, one that grows reads as drawn.
 */
export function revealRulesOnScroll(
  scope: Element | null,
  selector: string,
  opts: { stagger?: number; start?: string; duration?: number } = {},
): () => void {
  const g = core();
  if (!g || !scope || prefersReducedMotion()) return noop;

  const ctx = g.context(() => {
    const targets = g.utils.toArray<HTMLElement>(selector);
    if (!targets.length) return;

    g.set(targets, { scaleY: 0, transformOrigin: "50% 50%" });
    g.to(targets, {
      scaleY: 1,
      duration: opts.duration ?? 0.6,
      ease: EASE,
      stagger: opts.stagger ?? 0.06,
      scrollTrigger: {
        trigger: scope,
        start: opts.start ?? "top 82%",
        once: true,
      },
    });
  }, scope);

  return () => ctx.revert();
}

/**
 * Two soft pulses as `selector` scrolls in, then still forever.
 *
 * For the one badge on a list that has to be noticed without becoming a
 * flashing thing you learn to ignore.
 */
export function pulseOnScroll(
  scope: Element | null,
  selector: string,
  opts: { start?: string } = {},
): () => void {
  const g = core();
  if (!g || !scope || prefersReducedMotion()) return noop;

  const ctx = g.context(() => {
    const targets = g.utils.toArray<HTMLElement>(selector);
    if (!targets.length) return;

    g.fromTo(
      targets,
      { opacity: 0.35 },
      {
        opacity: 1,
        duration: 0.5,
        ease: "sine.inOut",
        // Three turns of a yoyo is two dips and a settle on full.
        repeat: 3,
        yoyo: true,
        scrollTrigger: { trigger: scope, start: opts.start ?? "top 82%", once: true },
      },
    );
  }, scope);

  return () => ctx.revert();
}

/**
 * Re-plays a short fade-up over `selector`. For content that swaps in place —
 * a toggle that replaces a list has to read as a change, not a flicker.
 * Returns a cleanup, and no-ops entirely under reduced motion.
 */
export function restagger(
  scope: Element | null,
  selector: string,
  opts: { y?: number; stagger?: number; duration?: number } = {},
): () => void {
  const g = core();
  if (!g || !scope || prefersReducedMotion()) return noop;

  const ctx = g.context(() => {
    const targets = g.utils.toArray<HTMLElement>(selector);
    if (!targets.length) return;

    g.fromTo(
      targets,
      { opacity: 0, y: opts.y ?? 10 },
      {
        opacity: 1,
        y: 0,
        duration: opts.duration ?? 0.25,
        ease: EASE,
        stagger: opts.stagger ?? 0.025,
      },
    );
  }, scope);

  return () => ctx.revert();
}

/**
 * Recalculates ScrollTrigger positions.
 *
 * The preloader locks scrolling while it runs, so every trigger built during
 * it measured a document that could not scroll. Call once the lock is off.
 */
export function refreshScrollTriggers(): void {
  if (!core()) return;
  ScrollTrigger.refresh();
}

function addStep(tl: gsap.core.Timeline, step: Step) {
  // Defaults first: a duration/ease written into `to` is the most specific
  // thing the author said, so it has to survive.
  const vars: gsap.TweenVars = { duration: DURATION, ease: EASE, ...(step.to ?? {}) };
  if (step.duration !== undefined) vars.duration = step.duration;
  if (step.ease !== undefined) vars.ease = step.ease;
  if (step.from) {
    tl.fromTo(step.target, step.from, vars, step.at);
  } else {
    tl.to(step.target, vars, step.at);
  }
}

function applyFinalState(steps: Step[], scope?: Element | null) {
  const g = core();
  if (!g) return;
  g.context(() => {
    steps.forEach((step) => {
      if (!step.to) return;
      const end: gsap.TweenVars = { ...step.to };
      delete end.duration;
      delete end.ease;
      g.set(step.target, end);
    });
  }, scope ?? undefined);
}
