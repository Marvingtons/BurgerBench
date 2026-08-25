import { BURGER_WINDOW_ID, BURGER_WINDOW_PATH } from "@/components/brand/BenchLogo";

export { BURGER_WINDOW_ID };

/**
 * The document's one copy of the silhouette: the clip the hero window
 * references. Laid out at zero size and never painted.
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
    </svg>
  );
}
