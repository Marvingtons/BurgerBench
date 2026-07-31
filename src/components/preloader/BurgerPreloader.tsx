"use client";

import { useEffect, useRef, useState } from "react";
import BurgerSvg from "./BurgerSvg";
import { buildStack, FADE_AT, MORPH_AT } from "./stackTimeline";
import { measureFlip, playTimeline, prefersReducedMotion, type Step } from "@/lib/gsap";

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
 * The burger stacks itself, then shrinks onto the header logo while the page
 * shows through. Plays once per session; the page underneath is fully rendered
 * the whole time, so the overlay never delays paint.
 */
export default function BurgerPreloader() {
  const [done, setDone] = useState(false);
  const [fading, setFading] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    const finish = () => {
      markPlayed();
      document.documentElement.dataset.preloaded = "1";
      document.documentElement.style.removeProperty("overflow");
      setDone(true);
    };

    if (alreadyPlayed()) {
      setDone(true);
      return;
    }

    // Reduced motion: no stacking, just a short CSS fade off the page.
    if (prefersReducedMotion() || !root) {
      setFading(true);
      const timer = setTimeout(finish, 320);
      return () => clearTimeout(timer);
    }

    document.documentElement.style.overflow = "hidden";

    const flip = measureFlip(stackRef.current, document.querySelector("[data-bb-logo]"));
    const morph: Step = flip
      ? {
          target: stackRef.current,
          to: { x: flip.x, y: flip.y, scale: flip.scale, duration: 0.6, ease: "power3.inOut" },
          at: MORPH_AT,
        }
      : {
          target: stackRef.current,
          to: { scale: 0.35, duration: 0.55, ease: "power3.inOut" },
          at: MORPH_AT,
        };

    const cleanup = playTimeline([...buildStack(), morph, fadeOut(root)], {
      scope: root,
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
      className={`grain grain-dark fixed inset-0 z-100 flex flex-col items-center justify-center gap-8 bg-char transition-opacity duration-300 ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div ref={stackRef} className="w-44 text-cream-ink sm:w-56">
        <BurgerSvg className="h-auto w-full" />
      </div>
      <p className="u-mono text-cream-ink/70">Burger Bench</p>
    </div>
  );
}

function fadeOut(root: Element): Step {
  return { target: root, to: { opacity: 0, duration: 0.45, ease: "power2.inOut" }, at: FADE_AT };
}
