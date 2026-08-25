"use client";

import { useEffect, useRef } from "react";
import { getImage } from "@/data/images";
import { prefersReducedMotion } from "@/lib/gsap";
import { onPageReveal } from "@/lib/pageReveal";
import { HERO_MEDIA } from "./heroMediaSource";

/**
 * The still behind the loop.
 *
 * A real closeup off the pass rather than a frame grab: it is what anyone on
 * reduced motion or a refused autoplay actually sees, so it should be the best
 * food photograph in the set, not the least bad frame of a video.
 */
const POSTER = getImage("chorizo-diablo")?.src ?? "/video/hero-griddle-poster.jpg";
const SRC = "/video/hero-griddle.mp4";

/**
 * The hero's one picture, covering whatever box it is given — which is always
 * the burger window, at every width.
 *
 * Playback is gated on the preloader rather than autoplaying: the loop starts
 * as the overlay hands off, so the footage is already moving when the hero is
 * uncovered, and nothing decodes behind the curtain. `preload="metadata"`
 * keeps the download off the critical path — headers are fetched immediately,
 * the body only once play() is called, and +faststart means it streams rather
 * than waiting for the whole file.
 */
export default function HeroMedia({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    // Reduced motion: the poster is the hero image. Never call play().
    if (!video || !root || prefersReducedMotion()) return;

    let wantsPlayback = false;
    let onScreen = true;

    const sync = () => {
      // Autoplay can still be refused (low power mode, platform policy).
      // The poster is a fine fallback, so failure is not worth handling.
      if (wantsPlayback && onScreen && !document.hidden) video.play().catch(() => {});
      else video.pause();
    };

    // Fires immediately when the preloader has already handed off — that covers
    // the session-skip path, where the reveal happens before this mounts.
    const unsubscribe = onPageReveal(() => {
      wantsPlayback = true;
      sync();
    });

    // Don't decode video that has been scrolled past, or that sits in a tab
    // nobody is looking at.
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);

    return () => {
      unsubscribe();
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={rootRef} className={`relative h-full w-full overflow-hidden bg-char ${className}`}>
      {/* The frame must never paint empty. React hoists this into <head>. */}
      <link rel="preload" as="image" href={POSTER} />

      {HERO_MEDIA === "video" ? (
        /* Centred-subject landscape inside a portrait window — cover-crop from
           the centre is correct here, letterboxing is not. */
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
      ) : (
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      )}

      {/* The grade. Stock footage lit for a kitchen sits cool and bright
          against butcher and char, and reads as a photo dropped onto the page
          rather than part of it. Three passes fix that and none of them move:
          a scrim that drops the edges into char so the frame has a floor, a
          thin warm wash that pulls the whole thing toward brass, and the same
          paper grain everything else on the site carries. Poster and video
          both sit under all three. */}
      <span aria-hidden="true" className="hero-grade-scrim" />
      <span aria-hidden="true" className="hero-grade-warm" />
      <span aria-hidden="true" className="grain-image" />
    </div>
  );
}
