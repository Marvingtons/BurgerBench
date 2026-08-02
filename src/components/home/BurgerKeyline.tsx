import { BURGER_WINDOW_PATH } from "@/components/brand/BenchMark";

/**
 * The brass keyline, now the silhouette's own outline rather than a rectangle
 * behind it: the same path, 3% larger about its centre, so it reads as a rule
 * drawn around the window instead of a frame the window happens to sit in.
 *
 * `preserveAspectRatio="none"` is deliberate — the box already carries the
 * shape's proportion, so the path maps onto the window exactly. That makes the
 * scale non-uniform in general, which is what `non-scaling-stroke` is for: the
 * line stays 1.5px whatever the box does to the geometry.
 */
export default function BurgerKeyline({ className = "" }: { className?: string }) {
  return (
    <svg
      data-hero-keyline
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className}`}
    >
      <path
        d={BURGER_WINDOW_PATH}
        transform="translate(0.5 0.5) scale(1.03) translate(-0.5 -0.5)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
