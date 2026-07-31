"use client";

import { useRef } from "react";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import LocationSwitcher from "@/components/layout/LocationSwitcher";
import TornDivider from "@/components/shared/TornDivider";
import { useLocation } from "@/context/LocationContext";
import { getTeaserTaps, TAP_COUNT } from "@/data/beers";
import { revealOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

/** Chalkboard strip: five taps off the current board, then send them to /beer. */
export default function TapTeaser() {
  const rootRef = useRef<HTMLElement>(null);
  const { locationId, location } = useLocation();
  const taps = getTeaserTaps(locationId);

  useGsapLayoutEffect(
    () => revealOnScroll(rootRef.current, "[data-tap]", { stagger: 0.06, y: 18 }),
    [],
  );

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

          <ul className="mt-12 divide-y divide-butcher/12 border-y border-butcher/12">
            {taps.map((tap) => (
              <li
                key={`${locationId}-${tap.number}`}
                data-tap
                className="flex items-baseline gap-4 py-4 sm:gap-6"
              >
                <span className="font-utility text-2xl text-sesame tabular-nums sm:text-3xl">
                  {String(tap.number).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg leading-tight font-extrabold text-butcher">
                    {tap.beer}
                  </span>
                  <span className="mt-0.5 block text-sm text-butcher/60">
                    {tap.brewery} · {tap.origin}
                  </span>
                </span>
                <span className="hidden text-right text-sm text-butcher/70 sm:block">
                  {tap.style}
                </span>
                <span className="font-utility text-sm text-butcher/80 tabular-nums">
                  {tap.abv.toFixed(1)}%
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
            <p className="font-utility text-xs text-butcher/70">
              {location.name} board · updated weekly
            </p>
          </div>
        </div>
      </section>
      <TornDivider tone="butcher" edge="top" />
    </>
  );
}
