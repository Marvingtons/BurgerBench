"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, scrubOnScroll, useGsapLayoutEffect } from "@/lib/gsap";
import { onPageReveal } from "@/lib/pageReveal";

const POSTER = "/video/hero-griddle-poster.jpg";
const SRC = "/video/hero-griddle.mp4";

/**
 * Variant C — the sizzle loop. Same panel geometry and frame treatment as the
 * photo slot, so switching HERO_ART costs no layout.
 *
 * Playback is gated on the preloader rather than autoplaying: the loop starts
 * as the overlay wipes away, so the footage is already moving when the hero is
 * uncovered. `preload="metadata"` keeps the download off the critical path —
 * headers are fetched immediately, the body only once play() is called, and
 * +faststart means it streams rather than waiting for the whole file.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    // Reduced motion: the poster is the hero image. Never call play().
    if (!video || prefersReducedMotion()) return;

    let wantsPlayback = false;
    const play = () => {
      // Autoplay can still be refused (low power mode, platform policy).
      // The poster is a fine fallback, so failure is not worth handling.
      video.play().catch(() => {});
    };

    // Fires immediately when the preloader has already handed off — that covers
    // the session-skip path, where the reveal happens before this mounts.
    const unsubscribe = onPageReveal(() => {
      wantsPlayback = true;
      play();
    });

    // Don't decode video for a tab nobody is looking at.
    const onVisibilityChange = () => {
      if (document.hidden) video.pause();
      else if (wantsPlayback) play();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      unsubscribe();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useGsapLayoutEffect(() => {
    // Scrubbed against the hero section, not the frame, so the scale tracks the
    // panel's full pass through the viewport. scrubOnScroll no-ops under
    // reduced motion, so no ScrollTrigger is created there.
    const frame = frameRef.current;
    return scrubOnScroll(frame, [{ target: videoRef.current, to: { scale: 1.08 }, at: 0 }], {
      trigger: frame?.closest("section") ?? null,
      start: "top top",
      end: "bottom top",
    });
  }, []);

  return (
    <div className="w-full max-w-lg lg:max-w-none">
      {/* The frame must never paint empty. React hoists this into <head>. */}
      <link rel="preload" as="image" href={POSTER} />

      <div className="relative">
        {/* The one decorative flourish, same as the photo slot: brass keyline
            offset 12px behind. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-card border border-sesame/70"
        />

        <div ref={frameRef} className="relative aspect-[4/5] overflow-hidden rounded-card bg-char">
          {/* Centred-subject landscape inside a portrait frame — cover-crop from
              the centre is correct here, letterboxing is not. */}
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
            src={SRC}
            aria-hidden="true"
            className="h-full w-full object-cover"
          />

          <span aria-hidden="true" className="vignette" />
          <span aria-hidden="true" className="grain-image" />

          {/* The footage's ground is near-black and warm — all but the panel
              colour. A hairline in the keyline's brass stops the frame edge
              dissolving into it. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-card border border-sesame/20"
          />
        </div>
      </div>

      <p className="u-mono mt-6 text-cream-ink/70">
        Fresh-ground chuck · 80/20 · pressed to order
      </p>
    </div>
  );
}
