"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import LocationSwitcher from "@/components/layout/LocationSwitcher";
import TornDivider from "@/components/shared/TornDivider";
import { useLocation } from "@/context/LocationContext";
import { getTeaserTaps, TAP_COUNT } from "@/data/beers";
import { pulseOnScroll, restagger, revealOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

/**
 * Chalkboard strip: five taps off the current board, then send them to /beer.
 *
 * The board is capped well short of the headline's measure. At 1920 a
 * full-width row put the beer's name and its style at opposite ends of the
 * screen with nothing between them, which is unreadable however nicely it is
 * set; the cap plus a dotted leader is how a printed list solves the same
 * problem, and the menu page already speaks that language.
 */
export default function TapTeaser() {
  const rootRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const { locationId, location } = useLocation();
  const taps = getTeaserTaps(locationId);

  useGsapLayoutEffect(() => {
    const root = rootRef.current;
    const rows = revealOnScroll(root, "[data-tap]", { stagger: 0.06, y: 18 });
    const chips = pulseOnScroll(root, "[data-tap-chip]");
    return () => {
      rows();
      chips();
    };
  }, []);

  // Switching boards replaces every row at once. Without this the swap is a
  // flicker you can miss; with it the new board arrives as a board.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    return restagger(rootRef.current, "[data-tap], [data-tap-caption]", {
      y: 10,
      stagger: 0.025,
      duration: 0.25,
    });
  }, [locationId]);

  return (
    <>
      <TornDivider tone="char" edge="top" />
      <section ref={rootRef} className="grain grain-dark bg-char">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              tone="dark"
              eyebrow={`${TAP_COUNT} taps · always rotating`}
              title="The board changes. Often."
              intro="Twenty handles per location, weighted hard toward North County breweries. Here’s what’s pouring right now."
            />
            <LocationSwitcher tone="dark" variant="panel" label="Choose a tap board" />
          </div>

          <ul
            ref={listRef}
            className="mt-12 max-w-[880px] divide-y divide-butcher/12 border-y border-butcher/12"
          >
            {taps.map((tap) => (
              <li
                key={`${locationId}-${tap.number}`}
                data-tap
                className="group -mx-3 flex items-baseline gap-4 rounded-card px-3 py-3.5 transition-colors duration-150 hover:bg-cream-ink/[0.04] sm:gap-5"
              >
                <span className="w-9 shrink-0 font-utility text-2xl text-sesame/70 tabular-nums transition-colors duration-150 group-hover:text-sesame sm:text-[1.75rem]">
                  {String(tap.number).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-lg leading-tight font-extrabold text-butcher">
                      {tap.beer}
                    </span>

                    {tap.justTapped && (
                      <span
                        data-tap-chip
                        className="shrink-0 rounded-[3px] border border-sesame/70 px-1.5 py-px font-utility text-[0.55rem] tracking-[0.14em] text-sesame uppercase"
                      >
                        Just tapped
                      </span>
                    )}

                    {/* Carries the eye across the gap, the way the printed
                        menu does. Hidden where the row is too narrow to have
                        a gap worth carrying. */}
                    <span aria-hidden="true" className="leader leader-dark hidden sm:block" />

                    <span className="hidden shrink-0 text-sm text-butcher/70 sm:block">
                      {tap.style}
                    </span>
                    <span className="ml-auto w-14 shrink-0 text-right font-utility text-sm text-butcher/80 tabular-nums sm:ml-0">
                      {tap.abv.toFixed(1)}%
                    </span>
                  </span>

                  <span className="mt-0.5 block text-sm text-butcher/60">
                    {tap.brewery} · {tap.origin}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/beer"
              className="rounded-card bg-sesame px-6 py-3 font-semibold text-char transition-colors hover:bg-sesame/85"
            >
              See all {TAP_COUNT} taps
            </Link>
            <p data-tap-caption className="font-utility text-xs text-butcher/70">
              {location.name} board · updated weekly
            </p>
          </div>
        </div>
      </section>
      <TornDivider tone="butcher" edge="top" />
    </>
  );
}
