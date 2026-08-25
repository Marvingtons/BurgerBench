"use client";

import { useRef } from "react";
import Link from "next/link";
import AwardBanner from "./AwardBanner";
import BurgerWindowDefs from "./BurgerWindowDefs";
import CredentialBar from "./CredentialBar";
import HeroMedia from "./HeroMedia";
import HeroWindow from "./HeroWindow";
import OrderButton from "@/components/shared/OrderButton";
import TornDivider from "@/components/shared/TornDivider";
import { playTimeline, useGsapLayoutEffect } from "@/lib/gsap";
import { onPageReveal } from "@/lib/pageReveal";

/**
 * Split hero: cream copy on the left, and in the char panel a burger-shaped
 * window onto the footage.
 *
 * Static by construction. The composition is whatever CSS says it is — one
 * layout at every width, no pin, no scrub, no measured geometry. The only
 * script here is a one-shot entrance that plays as the preloader hands off,
 * and the page scrolls straight past the section afterwards.
 *
 * The credential strip closes the section from inside this component, so char
 * hands off to it flush instead of leaving a rectangle hanging in the layout.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGsapLayoutEffect(
    () =>
      playTimeline(
        [
          { target: "[data-hero-eyebrow]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0 },
          { target: "[data-hero-line]", from: { y: 34, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.9 }, at: 0.08 },
          // The picture settles rather than arriving: a hair over full, easing
          // back to it. Inside the clip, so 1.03 overfills the shape and never
          // opens a gap along an edge.
          { target: "[data-hero-media]", from: { scale: 1.03 }, to: { scale: 1, duration: 1.1 }, at: 0.1 },
          { target: "[data-hero-sub]", from: { y: 20, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.7 }, at: 0.3 },
          { target: "[data-hero-credential]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.7 }, at: 0.45 },
          { target: "[data-hero-cta]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0.55 },
          { target: "[data-hero-spec]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.5 }, at: 0.7 },
          { target: "[data-hero-scroll]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.5 }, at: 0.8 },
        ],
        // Poses on its opening frame and waits for the preloader to hand off —
        // otherwise the whole intro plays behind the overlay and is over before
        // anyone sees it. Fires immediately when there's no overlay to wait for.
        { scope: rootRef.current, startOn: onPageReveal },
      ),
    [],
  );

  return (
    <section ref={rootRef} className="relative">
      <BurgerWindowDefs />

      <div className="relative min-h-[min(92svh,900px)] lg:grid lg:h-svh lg:min-h-0 lg:grid-cols-[55fr_45fr]">
        <div className="grain relative flex items-center bg-butcher px-5 py-14 lg:py-16 lg:pr-14 lg:pl-[var(--gutter)]">
          <div data-hero-copy className="w-full max-w-xl">
            <p data-hero-eyebrow className="u-mono text-griddle">
              Escondido &amp; Vista · North County San Diego
            </p>

            {/* text-wrap:wrap overrides the global balance — the line break here
                is deliberate, and balancing fights it into three lines. */}
            <h1
              data-hero-line
              className="display-condensed mt-6 text-display text-wrap text-char uppercase"
            >
              Serious burgers.
              <br />
              <span className="text-brass-ink">Family table.</span>
            </h1>

            <p data-hero-sub className="mt-7 max-w-lg text-lg text-pretty text-griddle">
              Handmade angus on brioche baked daily in Poway, twenty rotating taps, and high
              chairs at every other table. Two family-owned rooms: one on Grand Ave, one on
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

          {/* Sits in the bottom gap rather than in the flow, so the copy block
              stays optically centred. Desktop only: the column is the full
              screen there and has a gap to put it in. Stacked, the copy fills
              its own height and the cue would land on the buttons — and a phone
              does not need to be told the page scrolls. */}
          <p
            data-hero-scroll
            aria-hidden="true"
            className="absolute bottom-7 left-5 hidden items-center gap-3 lg:left-[var(--gutter)] lg:flex"
          >
            <span className="font-utility text-[0.6875rem] tracking-[0.2em] text-griddle uppercase">
              Scroll
            </span>
            <span className="scroll-cue-track">
              <span className="scroll-cue-run" />
            </span>
          </p>
        </div>

        {/* Char panel. The cell shrink-wraps the window, so the keyline can sit
            around the shape and the spec label can hang off its bottom edge
            wherever the height puts it. */}
        <div className="grain grain-dark relative flex items-center justify-center bg-char px-5 py-14 lg:px-10 lg:py-0">
          <div className="hero-window-cell">
            <HeroWindow media={<HeroMedia />} />

            <p
              data-hero-spec
              className="hero-spec absolute top-full left-0 mt-2.5 text-cream-ink/70"
            >
              Fresh-ground chuck · 80/20 · Pressed to order
            </p>
          </div>
        </div>
      </div>

      {/* The panel's foot. Char, full width, flush against the split above. */}
      <AwardBanner />
      <TornDivider tone="butcher" edge="top" />
    </section>
  );
}
