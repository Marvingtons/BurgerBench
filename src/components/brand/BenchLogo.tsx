import type { SVGProps } from "react";

/* ---------------------------------------------------------------------------
   Burger Bench — canonical artwork

   The client's logo, verbatim. Every `d` and `points` string below is exactly
   as supplied: no tracing, no simplification, no re-drawing, no rounding. The
   only changes made to the delivered file were removing its <style> block and
   its cls-* classes so colour comes from `currentColor`, and sorting the paths
   into named groups so the preloader has something to animate.

   If this artwork ever changes, it changes here and nowhere else. There is no
   second copy in the codebase.
--------------------------------------------------------------------------- */

export const LOGO_VIEW_BOX = "0 0 150.7 123.4";

/**
 * The emblem's own box, measured off the rendered `#emblem` group. Lets the
 * emblem crop tight for the header and the favicon without the wordmarks'
 * empty bands above and below it.
 */
export const EMBLEM_VIEW_BOX = "35.5 28.8 80.5 66.2";

/** BURGER, the upper band (y 6–23). */
const WORD_TOP = [
  "m24.4 13.4c0.8-0.2 1-1.4 1-2.6 0-3.1-3.5-4.2-6.3-4.2h-12.8v3.3h2.5v9h-2.5v3.6h13.3c3.8 0 7.1-1.2 7-4.7 0-1.9-0.5-3.4-2.2-4.1m-10.5-3.9h3.6c1.2 0 2.5 0.2 2.2 1.7-0.1 1-1.1 1.1-2.2 1.1h-3.6v-2.8zm5.1 9.1h-5v-3.1h4.6c0.9 0 2.4 0.1 2.4 1.5s-1.4 1.6-2 1.6",
  "m29.2 6.5h10.6v3.4h-2.5l0.1 6.8c0.2 1.8 1.9 2.6 3.3 2.5h1.5c1.8 0 2.8-0.8 2.7-2.3v-7h-2.3v-3.4h9.6v3.3h-2.7v7.8c-0.2 3.6-4 5.2-7.5 5.1h-2.8c-3.3 0-7.3-1.5-7.3-5.1l0.1-7.7h-2.8v-3.4z",
  "m72 18.9-2.5-3.4c2-0.3 4-1.3 4-4.1 0.2-3-2.4-4.9-5.8-4.9h-12.7v3.4h2.5v9h-2.5v3.6h10v-3.6h-2.3v-3h0.9l5.2 6.5h6.3v-3.5h-3.1zm-5.6-6h-3.8v-3h3.5c1.4 0 2.2 0.4 2.2 1.5 0 1.2-1.1 1.5-1.9 1.5",
  "m95.8 6.6v1.2c-1.5-0.8-3.5-1.6-6-1.5h-1.9c-3.3 0.1-10.4 1.4-10.4 7.6-0.2 6 4.7 8.7 11.6 8.8 2.5 0 5.5-0.4 6.8-1.3l0.4 1 3.1 0.1v-7.7l-8.1-0.1v3.5h2.6c-1 0.7-2 1.1-3.6 1.1-3.4 0-6.7-1.1-6.6-4.8 0.1-3 2.7-4.5 5.6-4.5 2.7 0 6.6 0.6 6.6 4h3.5v-7.5h-3.6z",
  "m141.5 18.9-2.6-3.4c2.2-0.3 4.1-1.8 4-3.9v-1.2c-0.3-3.1-3.4-3.9-6-3.9h-12.8v3.4h2.5v9h-2.5v3.5h10.7v-3.5h-2.7v-3h1.1l4.9 6.5h6.4v-3.5h-3zm-5.9-6h-3.5v-3h3.3c1.4 0 2.3 0.1 2.3 1.5 0 1.5-1.7 1.5-2.1 1.5",
];

const WORD_TOP_POLY = [
  "102.2 6.5 121.4 6.5 121.5 13 117.7 13 117.7 9.9 110.1 9.9 110 12.6 115.6 12.6 115.6 15.9 110.1 15.9 110 18.9 117.7 18.9 117.7 15.8 121.4 15.8 121.4 22.4 102.1 22.4 102.1 18.9 104.5 18.9 104.5 9.9 102.2 9.9",
];

/** BENCH, the lower band (y 101–117). */
const WORD_BOTTOM = [
  "m34.6 107.9c0.8-0.4 1-1.6 1-2.7 0-2.4-2.7-3.6-5.4-3.6h-14.2v3h2.6v8.8h-2.6v3.4h13.5c4.1 0 7.5-1 7.5-4.7 0-1.3-0.5-3.5-2.4-4.2m-10.7-3.3h3.8c0.9 0 2.3 0.1 2.1 1.4-0.1 0.9-1 0.9-1.9 0.9h-4v-2.3zm5 8.8h-5v-3.2h4.5c0.8 0 2.6 0.1 2.6 1.7 0 1.3-1.5 1.5-2.1 1.5",
  "m103.9 101.8 0.1 0.8v-1h3.9v7.3h-3.9v-0.8c-0.1-2.1-3.1-3.5-5.2-3.5-3.3-0.2-6.4 1.2-6.3 4.5-0.1 3.4 3.8 4.5 6.5 4.4 2.3 0 4.8-1.1 5-3h4c0.4 3.1-3 6.4-8.5 6.4h-2.9c-4.5 0-10.8-1.4-10.7-7.9-0.1-5.8 5.7-7.8 11.8-7.8 1.8 0 4 0.1 6.2 1.2",
];

const WORD_BOTTOM_POLY = [
  "39.5 101.6 58.7 101.6 58.7 107.4 55.2 107.4 55.2 104.6 47.1 104.6 47.1 107.1 53 107.1 53 110.5 47.2 110.5 47.2 113.3 55.2 113.3 55.2 110.4 58.7 110.4 58.7 116.8 39.5 116.8 39.5 113.3 42 113.3 42 104.6 39.5 104.6",
  "61.3 101.6 68.9 101.6 76.7 108.8 76.7 104.6 74.4 104.6 74.4 101.6 83.2 101.6 83.2 104.6 80.8 104.6 80.8 116.8 77.5 116.8 68 107.8 68 113.3 70.5 113.3 70.5 116.8 61.3 116.8 61.3 113.4 63.7 113.4 63.7 104.6 61.3 104.6",
  "110.8 101.6 120.8 101.6 120.8 104.6 118.4 104.6 118.4 107.1 126.2 107.1 126.2 104.6 123.6 104.6 123.6 101.6 134.4 101.6 134.4 104.6 131.7 104.6 131.7 113.3 134.4 113.3 134.4 116.8 123.5 116.8 123.5 113.3 126.1 113.3 126.2 110.5 118.4 110.5 118.4 113.3 120.8 113.3 120.8 116.8 110.7 116.8 110.7 113.4 113.4 113.4 113.4 104.6 110.8 104.6",
];

/**
 * The bench the burger is built on: the top band, the two pieces down each
 * side, and the bottom band. Split by side so the preloader can set the table
 * from the outside in.
 */
const FRAME_TOP =
  "m35.5 28.8v1.9h1.5c0.9 0 1.6 0.4 1.4 0.9-0.3 0.5-1.6 0.5-2.9 0.5v6.7h1.4c0.8-0.1 0.9 0.4 0 0.4h-1.4v3.8h6.1v0.1h10.2c4.2-5.2 11.4-10.9 21.8-11h2.6c7.4-0.1 16.3 3.1 21.6 10.9l18.1 0.1v-8.5h-1.9c-0.6-0.3-0.5-0.5 0-0.5h1.9v-2.5h-2.3c-0.5-0.3 0.2-0.6 0.7-0.8h1.6v-2h-80.4z";

const FRAME_LEFT = [
  "m44.1 59.5c0.6-1.8 1.9-3.1 3.7-3.4-0.2-4.5 0.9-7.8 2.6-10.8h-9.1l-3.2 0.3h-2.5l-0.1 5.9c1.2 0.1 1.9 0.9 0.1 0.9v2.2h1c0.5 0 0.7 0.6-1 0.5v4.2l4.3 0.2h4.2z",
  "m47.1 75c-4.6-1.6-4.4-8.1 0.2-9.2-1.7-0.7-3.1-2.1-3.3-4.1l-3.2 0.4h-5.3v2h0.8c1 0.2 0.6 0.7-0.8 0.8v2.9h1.3c0.9 0 0.4 0.5 0.1 0.4l-1.4 0.1 0.1 4.7h0.9c0.8 0.2 0.7 0.7 0 0.7h-1v2.2l12.5-0.1v-0.6l-0.9-0.2z",
];

const FRAME_RIGHT = [
  "m103.6 56.7-2-0.7c0.2-4-0.6-7.3-2.4-10.6h5.8 0.2 10.7l0.1 3.2h-1.9c-0.8 0.1-1 0.8 0 0.7l1.9 0.1v4.5l-1.9 0.1c-0.5 0.3-0.2 0.5 0.2 0.5h1.6v5h-10.6c-0.3-1.1-1-2.2-1.7-2.8z",
  "m101.1 75.2 0.1 0.1c4.5-0.7 5.9-7.2 1-9.4 1.7-0.7 2.9-2.2 3.1-4.1l5.6 0.1h5v4.6h-1.6c-0.7 0-0.7 0.6 0.2 0.6h1.4v3.9h-1.6c-0.8 0-0.6 0.6-0.1 0.5l1.7 0.1v4.3h-14.6l-0.2-0.7z",
];

const FRAME_BOTTOM =
  "m100.9 77.8c-0.7 4.4-3.2 9.7-8.1 10.7h-35.8c-4.3-0.5-7-4.6-8.5-10.7l-9 0.1-1.5 0.1-2.5 0.1v5.3h0.9c1 0.3 0.7 0.8-0.9 0.8v4.6h1.1c0.9 0 1 0.8-0.2 0.7h-0.9v5.5h80.4v-4.3h-1.9c-0.9-0.1-0.7-0.6 0-0.6h1.9v-8h-2.1c-0.6-0.2-0.4-0.5 0-0.5h2.1v-3.8h-15z";

const TOP_BUN = "m99 54.4h-49.2c0.4-10.4 10.2-20.3 23.9-20.4h2.7c12.5 0.1 23 9 23.3 20.4z";
const BOTTOM_BUN = "m50 75.5c0.3 3.5 2.2 10.9 7.7 11h34.5c4.5 0.4 7.2-7 7.2-11h-49.4z";
const DRIP = "m74.8 70-17.9-13.5h35.7l-17.8 13.5z";

const PATTY_BARS = [
  "m55.9 57.8h-7.3c-1.2 0.2-2.8 1.2-2.6 3.5 0 1.5 1.6 2.7 2.8 2.8h16.5l-9.2-6.3z",
  "m93.4 57.8h7.2c1.7-0.1 3 1.4 3.1 3 0.1 1.9-1.5 3.3-3.1 3.4h-16.6l9.4-6.4z",
  "m67.8 67.4h-19.4c-1.5 0.2-2.8 1.3-2.8 3.1s1.4 3.1 3 3.2h51.6c3.4 0.1 3.5-2.5 3.4-3.5-0.1-1.6-1.5-2.8-2.9-2.7h-19.3l-6.7 4.7-6.9-4.8z",
];

/* ---------------------------------------------------------------------------
   The hero media mask

   Not part of the logo, but brand geometry all the same, so it lives with it.
   Drawn for a 4:5 box: the crown's arc radii only resolve to a circle at that
   proportion, so the shape is redrawn, never restretched, if the box changes.
--------------------------------------------------------------------------- */

export const BURGER_WINDOW_PATH =
  "M0 .4" +
  "A.5 .4 0 0 1 1 .4" +
  "C1 .48 .962 .53 .962 .62" +
  "C.962 .7 1 .73 1 .8" +
  "C1 .9 .875 .99 .69 .998" +
  "L.31 .998" +
  "C.125 .99 0 .9 0 .8" +
  "C0 .73 .038 .7 .038 .62" +
  "C.038 .53 0 .48 0 .4" +
  "Z";

export const BURGER_WINDOW_ASPECT = 0.8;
export const BURGER_WINDOW_ID = "bb-burger-window";

/* ------------------------------------------------------------------------ */

type BenchLogoProps = Omit<SVGProps<SVGSVGElement>, "fill"> & {
  /** "full" is the three-row lockup; "emblem" crops to the burger and bench. */
  variant?: "full" | "emblem";
  /** Supply to make the logo meaningful to assistive tech; omit and it hides. */
  title?: string;
};

/**
 * The logo. Groups carry `id`s so the preloader can build the thing in order —
 * bench, then burger, then name — and so a devtools opacity toggle isolates
 * each part cleanly.
 */
export default function BenchLogo({
  variant = "full",
  title,
  ...rest
}: BenchLogoProps) {
  const emblemOnly = variant === "emblem";

  return (
    <svg
      viewBox={emblemOnly ? EMBLEM_VIEW_BOX : LOGO_VIEW_BOX}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title && <title>{title}</title>}

      <g id="emblem" data-logo="emblem">
        <g id="frame" data-logo="frame">
          <path data-part="frame-top" d={FRAME_TOP} />
          {FRAME_LEFT.map((d) => (
            <path key={d} data-part="frame-left" d={d} />
          ))}
          {FRAME_RIGHT.map((d) => (
            <path key={d} data-part="frame-right" d={d} />
          ))}
          <path data-part="frame-bottom" d={FRAME_BOTTOM} />
        </g>

        <g id="bottom-bun" data-logo="bottom-bun">
          <path d={BOTTOM_BUN} />
        </g>

        <g id="patty-bars" data-logo="patty-bars">
          {PATTY_BARS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>

        <g id="drip" data-logo="drip">
          <path d={DRIP} />
        </g>

        <g id="top-bun" data-logo="top-bun">
          <path d={TOP_BUN} />
        </g>
      </g>

      {!emblemOnly && (
        <>
          <g id="word-top" data-logo="word-top">
            {WORD_TOP.map((d) => (
              <path key={d} d={d} />
            ))}
            {WORD_TOP_POLY.map((points) => (
              <polygon key={points} points={points} />
            ))}
          </g>

          <g id="word-bottom" data-logo="word-bottom">
            {WORD_BOTTOM.map((d) => (
              <path key={d} d={d} />
            ))}
            {WORD_BOTTOM_POLY.map((points) => (
              <polygon key={points} points={points} />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}

/* ---------------------------------------------------------------------------
   String builders, for the places React can't reach: the OG and apple-touch
   renderers rasterise through Satori and take images, not components.
--------------------------------------------------------------------------- */

const EMBLEM_PATHS = [
  FRAME_TOP,
  ...FRAME_LEFT,
  ...FRAME_RIGHT,
  FRAME_BOTTOM,
  BOTTOM_BUN,
  ...PATTY_BARS,
  DRIP,
  TOP_BUN,
];

const WORD_PATHS = [...WORD_TOP, ...WORD_BOTTOM];
const WORD_POLYS = [...WORD_TOP_POLY, ...WORD_BOTTOM_POLY];

type MarkupOptions = {
  variant?: "full" | "emblem";
  fill?: string;
  /** Draws a rounded square plate behind the logo, for app icons. */
  plate?: string;
  /** Corner radius as a fraction of the plate's side. */
  plateRadius?: number;
  width?: number;
  height?: number;
};

export function benchLogoMarkup({
  variant = "full",
  fill = "#211a14",
  plate,
  plateRadius = 0.21,
  width,
  height,
}: MarkupOptions = {}): string {
  const emblemOnly = variant === "emblem";
  const box = emblemOnly ? EMBLEM_VIEW_BOX : LOGO_VIEW_BOX;
  const [x, y, w, h] = box.split(" ").map(Number);

  const paths = emblemOnly ? EMBLEM_PATHS : [...EMBLEM_PATHS, ...WORD_PATHS];
  const polys = emblemOnly ? [] : WORD_POLYS;
  const art =
    paths.map((d) => `<path d="${d}"/>`).join("") +
    polys.map((p) => `<polygon points="${p}"/>`).join("");

  // The plate is square whatever the artwork's proportion, because app icons
  // are, and it is drawn in the artwork's own user space so the logo sits
  // centred with the same air on every side.
  const side = Math.max(w, h) * 1.28;
  const px = x + w / 2 - side / 2;
  const py = y + h / 2 - side / 2;
  const plateBox = plate ? `${px} ${py} ${side} ${side}` : box;
  const plateRect = plate
    ? `<rect x="${px}" y="${py}" width="${side}" height="${side}" rx="${side * plateRadius}" fill="${plate}"/>`
    : "";

  const size =
    width && height ? ` width="${width}" height="${height}"` : "";

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${plateBox}"${size}>` +
    `${plateRect}<g fill="${fill}">${art}</g></svg>`
  );
}

export function benchLogoDataUri(options: MarkupOptions = {}): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(benchLogoMarkup(options))}`;
}
