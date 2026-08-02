import { BURGER_WINDOW_ID, BURGER_WINDOW_PATH } from "@/components/brand/BenchMark";

/** The hit-test copy, found by the scale search. Never painted. */
export const BURGER_WINDOW_PROBE_ID = "bb-burger-window-probe";

/**
 * The document's one copy of the silhouette: the clip every hero window
 * references, and a probe path beside it.
 *
 * The probe exists because the shape is not its own bounding box — its corners
 * are cut away. Working out how far the window has to grow before the viewport
 * is entirely inside it means asking the geometry directly, and
 * `isPointInFill` needs a rendered path to ask. It is laid out at zero size
 * rather than `display: none`, which would take its geometry away.
 */
export default function BurgerWindowDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      viewBox="0 0 1 1"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        <clipPath id={BURGER_WINDOW_ID} clipPathUnits="objectBoundingBox">
          <path d={BURGER_WINDOW_PATH} />
        </clipPath>
      </defs>
      {/* Filled, because isPointInFill asks about the fill region. Nothing
          paints — the svg around it is zero-sized and clipped. */}
      <path id={BURGER_WINDOW_PROBE_ID} d={BURGER_WINDOW_PATH} fill="#000" />
    </svg>
  );
}
