import FoodImage from "@/components/shared/FoodImage";

type HeroVideoProps = {
  /** e.g. "/video/sizzle.mp4" — drop the loop in and it takes over. */
  src?: string;
  /** Still frame shown before the loop decodes. Also the no-video fallback. */
  poster?: string;
  className?: string;
};

/**
 * Slot for the hero sizzle loop. Until a file exists it renders the poster
 * placeholder at the same aspect ratio, so swapping it in costs no layout.
 *
 * CLIENT: supply a 6–10s silent loop of the griddle — H.264 mp4 + webm,
 * under ~2MB, plus a poster frame.
 *
 * TODO: when a real loop lands, gate autoPlay on prefers-reduced-motion and
 * fall back to the poster frame.
 */
export default function HeroVideo({ src, poster, className = "" }: HeroVideoProps) {
  if (!src) {
    return (
      <FoodImage
        src={poster}
        alt="Burgers on the flat-top at Burger Bench"
        ratio="wide"
        caption="hero sizzle loop"
        priority
        className={className}
      />
    );
  }

  return (
    <video
      className={`aspect-[16/9] w-full rounded-card object-cover ${className}`}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      // Decorative: the headline already says what this is.
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
