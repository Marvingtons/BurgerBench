"use client";

import { useRef, useState } from "react";
import BurgerSvg from "./BurgerSvg";
import TornDivider from "@/components/shared/TornDivider";
import { buildReveal, buildStack, PLAYBACK_RATE } from "./stackTimeline";
import { playTimeline, prefersReducedMotion, useGsapLayoutEffect } from "@/lib/gsap";
import { revealPage } from "@/lib/pageReveal";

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
 * The logo builds itself layer by layer, then the overlay clears. Plays once
 * per session; the overlay sits on the site's own cream so the hand-off to the
 * page is a straight fade, and the page underneath is fully rendered the whole
 * time, so this never delays paint.
 */
export default function BurgerPreloader() {
  const [done, setDone] = useState(false);
  const [fading, setFading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Layout effect, not useEffect: the timeline's from-values have to be on the
  // layers before the first post-hydration paint. globals.css holds them at
  // opacity 0 until then.
  useGsapLayoutEffect(() => {
    const root = rootRef.current;

    const finish = () => {
      markPlayed();
      // Backstop for every path that never reaches the wipe — repeat visits,
      // reduced motion, the failsafe below. revealPage is idempotent.
      revealPage();
      document.documentElement.dataset.preloaded = "1";
      document.documentElement.style.removeProperty("overflow");
      setDone(true);
    };

    // Already seen this session: no overlay, no animation — but still go through
    // finish(), or the page-reveal latch never opens and everything waiting on
    // it (hero intro, hero video) stalls until the backstop timer.
    if (alreadyPlayed()) {
      finish();
      return;
    }

    // Reduced motion: no stacking, just a short CSS fade off the page.
    if (prefersReducedMotion() || !root) {
      setFading(true);
      const timer = setTimeout(finish, 320);
      return () => clearTimeout(timer);
    }

    document.documentElement.style.overflow = "hidden";

    const cleanup = playTimeline([...buildStack(), ...buildReveal(root, revealPage)], {
      scope: root,
      timeScale: PLAYBACK_RATE,
      onComplete: finish,
    });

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
      className={`grain fixed inset-0 z-100 flex items-center justify-center bg-butcher px-6 transition-opacity duration-300 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <BurgerSvg className="h-auto w-[min(72vw,20rem)] text-cocoa" />

      {/* The panel's trailing edge. Hangs just below the overlay and rides up
          with it, so the page is uncovered along the same tear that separates
          every other section on the site. */}
      <TornDivider tone="butcher" edge="bottom" className="absolute top-full left-0" />
    </div>
  );
}
