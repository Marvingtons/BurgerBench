"use client";

import { useCallback, useRef } from "react";
import Link from "next/link";
import AwardBanner from "./AwardBanner";
import BurgerKeyline from "./BurgerKeyline";
import BurgerWindowDefs, { BURGER_WINDOW_PROBE_ID } from "./BurgerWindowDefs";
import CredentialBar from "./CredentialBar";
import HeroMedia from "./HeroMedia";
import OrderButton from "@/components/shared/OrderButton";
import TornDivider from "@/components/shared/TornDivider";
import { BURGER_WINDOW_ID } from "@/components/brand/BenchMark";
import { HERO_AWARD } from "@/data/press";
import {
  counterScale,
  playTimeline,
  refreshScrollTriggers,
  scrubOnScroll,
  useGsapLayoutEffect,
} from "@/lib/gsap";
import { onPageReveal } from "@/lib/pageReveal";

/** Where the pin lets go. 130vh of scroll buys the expansion and one held beat. */
const SCRUB_DISTANCE = "+=130%";

/** The expansion is a desktop move; below this the hero is simply stacked. */
const EXPAND_AT = "(min-width: 1024px)";

const CLIP = `url(#${BURGER_WINDOW_ID})`;

/**
 * Split hero that opens through the shape of the brand.
 *
 * At rest: 55% cream copy, 45% char panel, and in the panel a burger-shaped
 * window onto viewport-sized footage. Scrolling scales that window up until
 * its edges have left the screen on every side, so the picture goes full-bleed
 * without ever being zoomed — the window grows, the media inside answers with
 * the reciprocal and holds still.
 *
 * The credential strip closes the section. It is inside this component on
 * purpose: the media's bottom edge is the section's bottom edge, so whatever
 * the scroll position, char hands off to the strip flush instead of leaving a
 * rectangle hanging in the layout.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const bleedRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  /**
   * How far the window has to grow before the viewport is entirely inside the
   * silhouette.
   *
   * The shape is not its own bounding box — its corners are cut away, so
   * covering the viewport's corners takes noticeably more than covering its
   * edges. Rather than guess a multiplier, ask the geometry: binary-search the
   * scale at which all four corners fall inside the fill.
   *
   * Measured off `offset*` rather than a client rect, because by the time a
   * refresh re-evaluates this the window may already be carrying a transform.
   */
  const fullBleedScale = useCallback(() => {
    const win = windowRef.current;
    const bleed = bleedRef.current;
    if (!win || !bleed || !win.offsetWidth) return 3;

    const probe = document.getElementById(BURGER_WINDOW_PROBE_ID) as SVGPathElement | null;
    const cx = win.offsetLeft + win.offsetWidth / 2;
    const cy = win.offsetTop + win.offsetHeight / 2;
    const corners: Array<[number, number]> = [
      [0, 0],
      [bleed.offsetWidth, 0],
      [0, bleed.offsetHeight],
      [bleed.offsetWidth, bleed.offsetHeight],
    ];

    const covers = (scale: number) =>
      corners.every(([px, py]) => {
        const x = (px - cx) / (win.offsetWidth * scale) + 0.5;
        const y = (py - cy) / (win.offsetHeight * scale) + 0.5;
        // No geometry API: fall back to the bounding box, which only ever
        // over-estimates, and the clip is dropped at the top of the range.
        if (!probe?.isPointInFill) return x >= 0 && x <= 1 && y >= 0 && y <= 1;
        return probe.isPointInFill(new DOMPoint(x, y));
      });

    let low = 1;
    let high = 12;
    if (!covers(high)) return high;
    for (let i = 0; i < 24; i += 1) {
      const mid = (low + high) / 2;
      if (covers(mid)) high = mid;
      else low = mid;
    }
    // A hair of overdraw, so no hairline of char survives along an edge.
    return high * 1.02;
  }, []);

  useGsapLayoutEffect(() => {
    const root = rootRef.current;
    const split = splitRef.current;
    const win = windowRef.current;
    const media = mediaRef.current;

    const intro = playTimeline(
      [
        { target: "[data-hero-eyebrow]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0 },
        { target: "[data-hero-line]", from: { y: 34, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.9 }, at: 0.08 },
        { target: "[data-hero-sub]", from: { y: 20, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.7 }, at: 0.3 },
        { target: "[data-hero-credential]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.7 }, at: 0.45 },
        { target: "[data-hero-cta]", from: { y: 16, opacity: 0 }, to: { y: 0, opacity: 1, duration: 0.6 }, at: 0.55 },
        { target: "[data-hero-scroll]", from: { opacity: 0 }, to: { opacity: 1, duration: 0.5 }, at: 0.8 },
      ],
      // Poses on its opening frame and waits for the preloader to hand off —
      // otherwise the whole intro plays behind the overlay and is over before
      // anyone sees it. Fires immediately when there's no overlay to wait for.
      { scope: root, startOn: onPageReveal },
    );

    // The preloader locks scrolling while it runs, so any trigger built during
    // it measured a document that could not scroll. Re-measure on hand-off.
    const unsubscribe = onPageReveal(() => refreshScrollTriggers());

    // Coming back through history restores from the bfcache with the scroll
    // position already applied and the pin's measurements from a page that has
    // since been torn down. Re-measure before anyone touches the wheel.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) refreshScrollTriggers();
    };
    window.addEventListener("pageshow", onPageShow);

    const hold = win && media ? counterScale(win, media) : undefined;

    const expand = scrubOnScroll(
      split,
      [
        // The composition dismantles itself first: the invitation to scroll
        // goes, then the two pieces of furniture drift off the shape they were
        // describing.
        { target: "[data-hero-scroll]", to: { opacity: 0, duration: 0.18 }, at: 0 },
        { target: "[data-hero-keyline]", to: { scale: 1.06, opacity: 0, duration: 0.18 }, at: 0 },
        { target: "[data-hero-spec]", to: { y: 12, opacity: 0, duration: 0.18 }, at: 0 },

        // The window opens. Accelerating, so it creeps at first and then
        // commits — a linear open reads mechanical at this size.
        {
          target: win,
          to: {
            scale: () => fullBleedScale(),
            transformOrigin: "50% 50%",
            duration: 0.7,
            ease: "power2.in",
            onUpdate: hold,
            // By here the silhouette's edges are off-screen on every side, so
            // dropping the clip changes nothing on screen and spares the
            // compositor a viewport-sized mask for the exit.
            onComplete: () => {
              if (win) win.style.clipPath = "none";
            },
            onReverseComplete: () => {
              if (win) win.style.clipPath = "";
            },
          },
          at: 0.12,
        },

        // The copy leaves under the advancing edge, top line first.
        {
          target: "[data-hero-copy] > *",
          to: { x: -40, opacity: 0, duration: 0.3, stagger: 0.04, ease: "power1.in" },
          at: 0.24,
        },

        // One held beat of nothing but food, with the credential on it.
        { target: "[data-hero-hold]", to: { opacity: 1, duration: 0.14 }, at: 0.84 },
      ],
      {
        trigger: split,
        pin: split,
        start: "top top",
        end: SCRUB_DISTANCE,
        when: EXPAND_AT,
        scrub: 0.4,
        invalidateOnRefresh: true,
        // Promoting a layer costs memory; it only earns that while it moves.
        onActive: (active) => {
          if (win) win.style.willChange = active ? "transform" : "";
          if (media) media.style.willChange = active ? "transform" : "";
        },
      },
    );

    return () => {
      intro();
      unsubscribe();
      window.removeEventListener("pageshow", onPageShow);
      expand();
    };
  }, [fullBleedScale]);

  return (
    <section ref={rootRef} className="relative">
      <BurgerWindowDefs />

      <div
        ref={splitRef}
        className="relative min-h-[min(92svh,900px)] lg:grid lg:h-svh lg:min-h-0 lg:grid-cols-[55fr_45fr]"
      >
        <div className="grain relative z-10 flex items-center bg-butcher px-5 py-14 lg:py-16 lg:pr-14 lg:pl-[var(--gutter)]">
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

          {/* Sits in the bottom gap rather than in the flow, so the copy block
              stays optically centred. */}
          <p
            data-hero-scroll
            aria-hidden="true"
            className="absolute bottom-7 left-5 flex items-center gap-3 lg:left-[var(--gutter)]"
          >
            <span className="font-utility text-[0.6875rem] tracking-[0.2em] text-griddle uppercase">
              Scroll
            </span>
            <span className="scroll-cue-track">
              <span className="scroll-cue-run" />
            </span>
          </p>
        </div>

        {/* Char panel. Carries the window's geometry, the keyline drawn around
            it and the label under it; the picture inside comes from the bleed
            layer, except on phones and reduced motion. */}
        <div className="grain grain-dark relative z-10 flex items-center bg-char px-5 py-14 lg:px-10 lg:py-0">
          <div className="flex h-full w-full flex-col justify-center">
            <div data-hero-slot className="relative aspect-[112/100] w-full shrink-0">
              <div className="hero-media-card h-full w-full" style={{ clipPath: CLIP }}>
                <HeroMedia layout="card" />
              </div>

              <BurgerKeyline className="text-sesame/70" />

              <p
                data-hero-spec
                className="hero-spec absolute top-full left-0 mt-2.5 text-cream-ink/70"
              >
                Fresh-ground chuck · 80/20 · Pressed to order
              </p>
            </div>
          </div>
        </div>

        {/* The window onto viewport-sized footage. Above both columns, below
            the header — the cream bar stays solid over it. */}
        <div
          ref={bleedRef}
          data-hero-bleed
          className="hero-media-bleed absolute inset-0 z-20 overflow-hidden"
        >
          <div ref={windowRef} data-hero-window className="hero-window" style={{ clipPath: CLIP }}>
            <div ref={mediaRef} data-hero-media className="hero-window-media">
              <HeroMedia layout="bleed" />
            </div>
          </div>
        </div>

        <p
          data-hero-hold
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="hero-media-bleed pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-8 text-center font-utility text-[0.6875rem] tracking-[0.24em] text-cream-ink uppercase"
        >
          {HERO_AWARD.outlet} · {HERO_AWARD.award} · {HERO_AWARD.year}
        </p>
      </div>

      {/* The panel's foot. Char, full width, flush against the split above. */}
      <AwardBanner />
      <TornDivider tone="butcher" edge="top" />
    </section>
  );
}
