import type { SVGProps } from "react";
import {
  BURGER_WINDOW_ASPECT,
  BURGER_WINDOW_ID,
  BURGER_WINDOW_PATH,
  BUN_BOTTOM,
  BUN_TOP,
  PATTY,
  PLATE_INSET_TRANSFORM,
  PLATE_RADIUS,
  SLATS,
  SOLID_WEIGHT,
  VIEW_BOX,
  weightFor,
} from "./benchMarkGeometry";

/**
 * The mark's silhouette, for cutting a hole the shape of the brand. Lives in
 * the geometry file with everything else the identity draws from; re-exported
 * here so consumers only ever have to know about the brand component.
 */
export { BURGER_WINDOW_PATH, BURGER_WINDOW_ASPECT, BURGER_WINDOW_ID };

type BenchMarkProps = Omit<SVGProps<SVGSVGElement>, "stroke" | "fill" | "width" | "height"> & {
  /**
   * "line" is the mark itself — strokes on whatever it sits on.
   * "solid" is the app-icon lockup: the same mark on a filled rounded square.
   */
  variant?: "line" | "solid";
  /**
   * Rendered size in px. Sets the box AND the stroke, so the line lands at
   * LINE_PX whatever the mark is scaled to. Prefer this over sizing by class.
   */
  size?: number;
  /** Line colour. Defaults to the inherited text colour. */
  stroke?: string;
  /** Plate colour behind the mark in the solid variant. */
  plate?: string;
  /**
   * Stroke in viewBox units, overriding the one `size` derives. Only the
   * preloader uses this — see DISPLAY_WEIGHT.
   */
  weight?: number;
  /** Supply to make the mark meaningful to assistive tech; omit and it hides. */
  title?: string;
};

/**
 * The Burger Bench mark: a burger drawn out of bench slats.
 *
 * Three horizontal lines run the full width of the frame. They are also the
 * burger's own horizontal edges — the bun's baseline, the patty's centre, the
 * bottom bun's shoulder — so the silhouette is built from the bench rather
 * than sitting on top of it. Nothing here is filled and there is no containing
 * box; the mark is only ever strokes.
 *
 * There is exactly one cut of this artwork. No simplified set, no small-size
 * redraw, no second copy — header, footer, preloader, favicon and OG all draw
 * the same seven paths out of `./benchMarkGeometry`. What changes between them
 * is the box and the stroke, never the shape.
 *
 * `stroke-width` sits on the <svg> so it inherits: the preloader's hand-off
 * tweens that one attribute and every stroke follows.
 */
export default function BenchMark({
  variant = "line",
  size,
  stroke = "currentColor",
  plate = "#efe7d8",
  weight,
  title,
  ...rest
}: BenchMarkProps) {
  const solid = variant === "solid";
  const strokeWidth = weight ?? (solid ? SOLID_WEIGHT : weightFor(size ?? 40));

  const mark = (
    <g fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
      {/* The bench. Drawn first, and read as behind. */}
      <g data-mark="slats">
        {SLATS.map((d) => (
          <path key={d} data-mark="slat" d={d} />
        ))}
      </g>

      {/* The burger. Every horizontal edge it needs is already on the bench,
          so these are the open strokes that close the silhouette. */}
      <g data-mark="burger">
        <path data-mark="bun-top" d={BUN_TOP} />
        {PATTY.map((d) => (
          <path key={d} data-mark="patty" d={d} />
        ))}
        <path data-mark="bun-bottom" d={BUN_BOTTOM} />
      </g>
    </g>
  );

  return (
    <svg
      viewBox={VIEW_BOX}
      width={size}
      height={size}
      strokeWidth={strokeWidth}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title && <title>{title}</title>}
      {solid ? (
        <>
          <rect width="40" height="40" rx={PLATE_RADIUS} fill={plate} />
          {/* Pulled in off the plate edge — the slats stop short of the corner
              radius instead of running into it. */}
          <g transform={PLATE_INSET_TRANSFORM}>{mark}</g>
        </>
      ) : (
        mark
      )}
    </svg>
  );
}
