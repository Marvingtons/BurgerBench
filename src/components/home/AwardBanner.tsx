"use client";

import { useRef } from "react";
import { PRESS } from "@/data/press";
import { revealOnScroll, revealRulesOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

/** The one that earns the emphasis. Everything else sits back. */
const LEAD = PRESS[0].id;

/**
 * The char panel's foot: the credential strip, full viewport width, closing
 * the hero. Lives inside the hero section so the panel above it has something
 * flush to hand off to — there is no scroll position where the char field ends
 * in mid-air.
 *
 * Text-set "logos" for now — the real lockups drop straight in without
 * touching layout.
 * CLIENT: supply logo SVGs for Food & Wine, Yelp, TripAdvisor, Nextdoor, Surfrider.
 */
export default function AwardBanner() {
  const rootRef = useRef<HTMLElement>(null);

  useGsapLayoutEffect(() => {
    const root = rootRef.current;
    const entries = revealOnScroll(root, "[data-cred]", { y: 12, stagger: 0.06, duration: 0.55 });
    const rules = revealRulesOnScroll(root, "[data-cred-rule]", { stagger: 0.06 });
    return () => {
      entries();
      rules();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="Awards and press"
      className="grain grain-dark relative bg-char"
    >
      <div className="mx-auto max-w-6xl px-5 py-6">
        <p className="u-mono text-center text-butcher/60">Recognized by</p>

        <ul className="mt-5 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
          {PRESS.map((item, index) => {
            const lead = item.id === LEAD;
            return (
              <li
                key={item.id}
                data-cred
                className="relative grid grid-rows-[auto_1fr_auto] gap-1.5 px-4 text-center lg:px-6"
              >
                {/* Between the five, never on the outer edges. */}
                {index > 0 && (
                  <span
                    data-cred-rule
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 hidden w-px bg-butcher/25 lg:block"
                  />
                )}
                <p
                  className={`font-display text-sm leading-tight ${
                    lead ? "font-extrabold text-cream-ink" : "font-semibold text-butcher/70"
                  }`}
                >
                  {item.outlet}
                </p>
                <p className="text-[0.8125rem] leading-snug text-butcher/60">{item.award}</p>
                <p className="font-utility text-[0.65rem] tracking-[0.14em] text-butcher/60 uppercase">
                  {item.year}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
