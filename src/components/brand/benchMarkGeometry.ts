/**
 * The mark's geometry, and nothing else.
 *
 * <BenchMark /> draws it in React; `benchMarkDataUri()` draws it as a string
 * for the places React can't reach — the OG and apple-touch renderers, which
 * rasterise through Satori and take images, not components. Both read from the
 * constants below, so the drawing only ever exists once.
 *
 * `src/app/icon.svg` is a hand-exported copy of the solid variant, the way a
 * PNG export would be. If any path here changes, re-export it.
 */

export const VIEW_BOX = "0 0 40 40";

/** Full-bleed horizontals — the bench, and the burger's own edges. */
export const SLATS = ["M1 16.5h38", "M1 22h38", "M1 27.5h38"] as const;

export const BUN_TOP = "M8 16.5C8 11.3 13.4 7 20 7s12 4.3 12 9.5";

/**
 * Two paths, not one — the preloader draws the flanks out from the centre at
 * the same time, and a single path would draw them in sequence.
 */
export const PATTY = [
  "M8 16.5c-1.4 1.4-1.8 3.2-1.8 5.5s.4 4.1 1.8 5.5",
  "M32 16.5c1.4 1.4 1.8 3.2 1.8 5.5s-.4 4.1-1.8 5.5",
] as const;

export const BUN_BOTTOM = "M8 27.5v1.7c0 2.7 4.8 4.3 12 4.3s12-1.6 12-4.3v-1.7";

/* -------------------------------------------------------------------------
   The window

   The same identity as a silhouette, for cutting holes in things. One closed
   path, no interior cutouts, normalised to 0–1 in both axes so it can be
   handed straight to clipPathUnits="objectBoundingBox".

   Read top to bottom: a generous, near-flat crown; shoulders at 42%; sides
   that fall almost straight and then pinch in 4% at 62%, where the patty
   would be; a shallow rounded base. The pinch is the whole trick — without
   it the shape is an egg.
------------------------------------------------------------------------- */

export const BURGER_WINDOW_PATH =
  "M0 .417" +
  "C0 .135 .219 0 .5 0" +
  "C.781 0 1 .135 1 .417" +
  "C1 .521 .963 .563 .963 .625" +
  "C.963 .698 .995 .729 .992 .802" +
  "C.985 .917 .813 1 .5 1" +
  "C.187 1 .015 .917 .008 .802" +
  "C.005 .729 .037 .698 .037 .625" +
  "C.037 .563 0 .521 0 .417" +
  "Z";

/**
 * Width over height. The path is normalised, so the box it is dropped into
 * has to carry the proportion or the silhouette stretches. A shade wider than
 * tall: enough to read as a burger seen side-on, not so wide that it can only
 * ever be a letterbox in a portrait panel.
 */
export const BURGER_WINDOW_ASPECT = 1.12;

/** The one clipPath in the document. Referenced by url(). */
export const BURGER_WINDOW_ID = "bb-burger-window";

/** Solid plate: corner radius, and how far the mark pulls in off the corners. */
export const PLATE_RADIUS = 8.5;
export const PLATE_INSET = 0.78;

/**
 * The mark's line, in CSS pixels. This — not a viewBox number — is the thing
 * that has to be constant, because a stroke that scales with the artwork turns
 * a 6px outline at poster size into a 1.4px hairline in the header, and the
 * two stop reading as the same mark. `size` on <BenchMark /> derives the
 * viewBox weight from this.
 */
export const LINE_PX = 2;

/** Stroke in viewBox units that renders LINE_PX at a given rendered size. */
export function weightFor(px: number): number {
  return (LINE_PX * 40) / px;
}

/**
 * The poster weight — proportional, so a large mark reads bold. Only the
 * preloader asks for it, and the flight tweens it back to the header's on the
 * way down, so the two ends of the morph are the same object.
 */
export const DISPLAY_WEIGHT = 2;

/** Heavier, because the plate is only ever rasterised small. */
export const SOLID_WEIGHT = 2.6;

export const PLATE_INSET_TRANSFORM = `translate(20 20) scale(${PLATE_INSET}) translate(-20 -20)`;

/** Every stroke in the mark, in paint order. There is no other list. */
export const ALL_PATHS = [...SLATS, BUN_TOP, ...PATTY, BUN_BOTTOM] as const;

type MarkupOptions = {
  variant?: "line" | "solid";
  stroke?: string;
  plate?: string;
  size?: number;
  /** Stroke in viewBox units, overriding the one `size` derives. */
  weight?: number;
};

/** The mark as standalone SVG markup. */
export function benchMarkMarkup({
  variant = "line",
  stroke = "#211a14",
  plate = "#efe7d8",
  size = 40,
  weight: weightOverride,
}: MarkupOptions = {}): string {
  const solid = variant === "solid";
  const weight = weightOverride ?? (solid ? SOLID_WEIGHT : weightFor(size));
  const paths = ALL_PATHS.map((d) => `<path d="${d}"/>`).join("");

  const group =
    `<g fill="none" stroke="${stroke}" stroke-width="${weight}" ` +
    `stroke-linecap="round" stroke-linejoin="round">${paths}</g>`;

  const body = solid
    ? `<rect width="40" height="40" rx="${PLATE_RADIUS}" fill="${plate}"/>` +
      `<g transform="${PLATE_INSET_TRANSFORM}">${group}</g>`
    : group;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW_BOX}" ` +
    `width="${size}" height="${size}">${body}</svg>`
  );
}

/** The same markup, ready to hand to an <img src>. */
export function benchMarkDataUri(options: MarkupOptions = {}): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(benchMarkMarkup(options))}`;
}
