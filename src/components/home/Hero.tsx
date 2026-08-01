"use client";

import { useRef } from "react";
import Link from "next/link";
import CredentialBar from "./CredentialBar";
import HeroPhoto from "./HeroPhoto";
import HeroVideo from "./HeroVideo";
import BurgerBlueprint from "./BurgerBlueprint";
import { HERO_ART } from "./heroArt";
import OrderButton from "@/components/shared/OrderButton";
import { playTimeline, scrubOnScroll, useGsapLayoutEffect } from "@/lib/gsap";
import { onPageReveal } from "@/lib/pageReveal";

/**
 * Split hero: 55% cream copy, 45% full-bleed char panel. The panel bleeds to
 * the viewport edge while the copy stays aligned to the site column via
 * --gutter. Vertical seam between them, torn edges reserved for horizontal
 * section breaks.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useGsapLayoutEffect(() => {
    const root = rootRef.current;
    const art = artRef.current;

    const intro = playTimeline(
      [
        { target: "[data-hero-eyebrow]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0 },
        { target: "[data-hero-line]", from: { y: 34, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.9 }, at: 0.08 },
        { target: "[data-hero-sub]", from: { y: 20, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.7 }, at: 0.3 },
        { target: "[data-hero-credential]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.7 }, at: 0.45 },
        { target: "[data-hero-cta]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0.55 },
      ],
      // Poses on its opening frame and waits for the preloader to wipe away —
      // otherwise the whole intro plays behind the overlay and is over before
      // anyone sees it. Fires immediately when there's no overlay to wait for.
      { scope: root, startOn: onPageReveal },
    );

    // Blueprint layers drift apart on the way out; the photo just parallaxes.
    const scrub =
      HERO_ART === "blueprint"
        ? scrubOnScroll(
            art,
            [
              { target: '[data-bb="bun-top"]', to: { y: -60 }, at: 0 },
              { target: '[data-bb="lettuce"]', to: { y: -32 }, at: 0 },
              { target: '[data-bb="tomato"]', to: { y: -14 }, at: 0 },
              { target: '[data-bb="cheese"]', to: { y: 6 }, at: 0 },
              { target: '[data-bb="patty"]', to: { y: 26 }, at: 0 },
              { target: '[data-bb="bun-bottom"]', to: { y: 58 }, at: 0 },
            ],
            { trigger: root, start: "top top", end: "+=120%" },
          )
        : scrubOnScroll(art, [{ target: art, to: { y: -48 }, at: 0 }], {
            trigger: root,
            start: "top top",
            end: "+=120%",
          });

    return () => {
      intro();
      scrub();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative grid min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[55fr_45fr]"
    >
      <div className="grain flex items-center bg-butcher px-5 py-14 lg:py-20 lg:pr-14 lg:pl-[var(--gutter)]">
        <div className="w-full max-w-xl">
          <p data-hero-eyebrow className="u-mono text-griddle">
            Escondido &amp; Vista · North County San Diego
          </p>

          {/* text-wrap:wrap overrides the global balance — the line break here
              is deliberate, and balancing fights it into three lines. */}
          <h1
            data-hero-line
            className="display-condensed mt-6 text-display text-wrap uppercase text-char"
          >
            Serious burgers.
            <br />
            <span className="text-brass-ink">Family table.</span>
          </h1>

          <p data-hero-sub className="mt-7 max-w-lg text-lg text-pretty text-griddle">
            Handmade angus on brioche baked daily in Poway, twenty rotating taps, and high
            chairs at every other table. Two family-owned rooms — one on Grand Ave, one on
            Main St.
          </p>

          <div data-hero-credential className="mt-8">
            <CredentialBar />
          </div>

          <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-3">
            <OrderButton size="lg" />
            <Link href="/menu" className="btn btn-secondary px-7 py-3.5">
              View Menu
            </Link>
          </div>
        </div>
      </div>

      {/* Char panel, full-bleed right. Seam instead of a torn edge. */}
      <div className="grain grain-dark relative flex items-center bg-char px-5 py-14 lg:border-l lg:border-sesame/25 lg:py-20 lg:pr-[var(--gutter)] lg:pl-14">
        <div ref={artRef} className="mx-auto w-full">
          {HERO_ART === "blueprint" && <BurgerBlueprint />}
          {HERO_ART === "video" && <HeroVideo />}
          {HERO_ART === "photo" && <HeroPhoto />}
        </div>
      </div>
    </section>
  );
}
