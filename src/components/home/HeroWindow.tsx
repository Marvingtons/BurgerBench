"use client";

import { useEffect, useRef, type ReactNode } from "react";
import BurgerKeyline from "./BurgerKeyline";

/**
 * The burger-shaped window and the brass rule around it.
 *
 * Invariants (do not violate):
 * - The window is HEIGHT-driven. Width comes ONLY from aspect-ratio: 4/5.
 *   Nothing in this subtree may set width or max-width.
 * - The media fills the window exactly. There is no other box it has to match,
 *   so there is nothing to measure — the whole sizing model lives in CSS.
 *
 * The keyline is a sibling of the window, not a child: the window carries the
 * clip, and a clip applies to the whole subtree, so a rule drawn outside the
 * silhouette from inside it would be cut away to nothing.
 */
export default function HeroWindow({ media }: { media: ReactNode }) {
  const windowRef = useRef<HTMLDivElement>(null);

  // Dev-only: the two things about this box that must never be true at once
  // are a stretched shape and a missing mask. Both are silent failures.
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const win = windowRef.current;
    if (!win || !win.offsetHeight) return;

    const aspect = win.offsetWidth / win.offsetHeight;
    if (Math.abs(aspect - 0.8) > 0.01) {
      console.error(`[HeroWindow] ASPECT VIOLATED: ${aspect.toFixed(3)} (must be 0.800)`);
    }
    if (getComputedStyle(win).clipPath === "none") {
      console.error("[HeroWindow] MASK MISSING: .hero-window is unclipped.");
    }
  }, []);

  return (
    <>
      <div ref={windowRef} data-hero-window className="hero-window">
        <div data-hero-media className="hero-window__media">
          {media}
        </div>
      </div>

      <BurgerKeyline className="text-sesame/70" />
    </>
  );
}
