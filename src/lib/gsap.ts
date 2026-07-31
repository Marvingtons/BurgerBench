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
  target: gsap.DOMTarget;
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

  const ctx = g.context(() => {
    const tl = g.timeline({ delay: opts.delay ?? 0, onComplete: opts.onComplete });
    steps.forEach((step) => addStep(tl, step));
  }, opts.scope ?? undefined);

  return () => ctx.revert();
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
 * Scrubs a set of steps against scroll position over a distance.
 * Used for the hero burger build. No pinning — pinning costs CLS and perf.
 */
export function scrubOnScroll(
  scope: Element | null,
  steps: Step[],
  opts: { start?: string; end?: string; trigger?: Element | null } = {},
): () => void {
  const g = core();
  if (!g || !scope || prefersReducedMotion()) return noop;

  const ctx = g.context(() => {
    const tl = g.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: opts.trigger ?? scope,
        start: opts.start ?? "top top",
        end: opts.end ?? "+=120%",
        scrub: 0.6,
      },
    });
    steps.forEach((step) => addStep(tl, { ease: "none", ...step }));
  }, scope);

  return () => ctx.revert();
}

/**
 * FLIP-style transform that moves `from` onto `to` (used by the preloader to
 * land the burger exactly on the header logo). Returns null if either is gone.
 */
export function measureFlip(
  from: Element | null,
  to: Element | null,
): { x: number; y: number; scale: number } | null {
  if (!from || !to) return null;
  const a = from.getBoundingClientRect();
  const b = to.getBoundingClientRect();
  if (!a.width || !b.width) return null;
  return {
    x: b.left + b.width / 2 - (a.left + a.width / 2),
    y: b.top + b.height / 2 - (a.top + a.height / 2),
    scale: b.width / a.width,
  };
}

/** Recalculates ScrollTrigger positions — call after fonts/images settle. */
export function refreshScrollTriggers(): void {
  if (!core()) return;
  ScrollTrigger.refresh();
}

function addStep(tl: gsap.core.Timeline, step: Step) {
  const vars: gsap.TweenVars = {
    ...(step.to ?? {}),
    duration: step.duration ?? DURATION,
    ease: step.ease ?? EASE,
  };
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
