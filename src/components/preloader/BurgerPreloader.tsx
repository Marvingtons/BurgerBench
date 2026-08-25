"use client";

import { useRef, useState } from "react";
import BenchLogo from "@/components/brand/BenchLogo";
import TornDivider from "@/components/shared/TornDivider";
import { buildStack, buildHandoff, PLAYBACK_RATE } from "./markTimeline";
import {
  playTimeline,
  prefersReducedMotion,
  refreshScrollTriggers,
  useGsapLayoutEffect,
} from "@/lib/gsap";
import { preparePage, revealPage } from "@/lib/pageReveal";

const SESSION_KEY = "bb:preloaded";

function alreadyPlayed(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markPlayed() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage blocked — it just plays again next navigation. Not fatal.
  }
}

/**
 * The mark draws itself, then flies into the header. Plays once per session;
 * the overlay sits on the site's own cream so the hand-off to the page is a
 * straight continuation, and the page underneath is fully rendered the whole
 * time, so this never delays paint.
 *
 * The header's own mark is held at opacity 0 until this finishes (see
 * globals.css) — otherwise the flight lands on a mark that is already there.
 */
export default function BurgerPreloader() {
  const [done, setDone] = useState(false);
  const [fading, setFading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  // Layout effect, not useEffect: the timeline's from-values have to be on the
  // strokes before the first post-hydration paint. globals.css holds them at
  // opacity 0 until then.
  useGsapLayoutEffect(() => {
    const root = rootRef.current;
    const backdrop = backdropRef.current;

    const finish = () => {
      markPlayed();
      // Backstop for every path that never reaches the wipe — repeat visits,
      // reduced motion, the failsafe below. revealPage is idempotent.
      revealPage();
      document.documentElement.dataset.preloaded = "1";
      document.documentElement.style.removeProperty("overflow");
      // Every reveal-on-scroll trigger on the page was built against a document
      // this component had locked. Re-measure now the lock is off, and only
      // here — the lock is this component's doing, so the fix is too.
      refreshScrollTriggers();
      setDone(true);
    };

    // Already seen this session: no overlay, no animation — but still go through
    // finish(), or the page-reveal latch never opens and everything waiting on
    // it (hero intro, hero video) stalls until the backstop timer.
    if (alreadyPlayed()) {
      finish();
      return;
    }

    const mark = root?.querySelector("[data-bb-mark]");

    // Reduced motion: no build, no flight, just the finished lockup and a short
    // CSS fade off the page.
    if (prefersReducedMotion() || !root || !backdrop || !mark) {
      setFading(true);
      const timer = setTimeout(finish, 320);
      return () => clearTimeout(timer);
    }

    document.documentElement.style.overflow = "hidden";

    const cleanup = playTimeline(
      [...buildStack(root, preparePage), ...buildHandoff(backdrop, mark, revealPage)],
      { scope: root, timeScale: PLAYBACK_RATE, onComplete: finish },
    );

    // Safety net: rAF is suspended in background tabs, which would otherwise
    // leave the overlay up and scroll locked indefinitely.
    const failsafe = setTimeout(finish, 6000);

    return () => {
      clearTimeout(failsafe);
      document.documentElement.style.removeProperty("overflow");
      cleanup();
    };
  }, []);

  if (done) return null;

  return (
    <div
      id="bb-preloader"
      ref={rootRef}
      aria-hidden="true"
      className={`fixed inset-0 z-100 transition-opacity duration-300 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* The panel. A separate layer from the mark, because the two move apart
          at the end — this wipes up, the mark flies to the header. */}
      <div ref={backdropRef} className="grain absolute inset-0 bg-butcher">
        {/* The panel's trailing edge. Hangs just below it and rides up with it,
            so the page is uncovered along the same tear that separates every
            other section on the site. */}
        <TornDivider tone="butcher" edge="bottom" className="absolute top-full left-0" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-6">
        <BenchLogo data-bb-mark="" className="h-auto w-[min(320px,60vw)] text-char" />
      </div>
    </div>
  );
}
