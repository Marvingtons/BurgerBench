type TornDividerProps = {
  /** Colour of the paper being torn — i.e. the section this edge belongs to. */
  tone?: "butcher" | "char" | "sesame";
  /** "top" tears the upper edge of the following section, "bottom" the lower. */
  edge?: "top" | "bottom";
  className?: string;
};

const FILL: Record<NonNullable<TornDividerProps["tone"]>, string> = {
  butcher: "fill-butcher",
  char: "fill-char",
  sesame: "fill-sesame",
};

/**
 * The structural signature of the site: sections meet on a torn paper edge
 * instead of a straight rule. One path, flipped and recoloured.
 */
export default function TornDivider({
  tone = "butcher",
  edge = "top",
  className = "",
}: TornDividerProps) {
  return (
    <svg
      className={`pointer-events-none block h-[9px] w-full sm:h-[13px] ${
        edge === "bottom" ? "rotate-180" : ""
      } ${className}`}
      viewBox="0 0 1440 26"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className={FILL[tone]}
        d="M0 26V8.6l38-2.1 41 4.3 36-5.9 44 3.2 39-6.3 47 5.1 35-3.4 42 6.6 40-7.2 46 4.8 37-2.6 43 6.1 41-5.4 45 3.7 38-6.8 44 5.6 36-3.9 42 6.9 40-6.2 47 4.4 35-2.8 43 5.7 41-6.6 45 4.1 38-3.3 44 6.4 36-5.1 42 3.6 40-6.7 47 5.3 35-2.4 43 4.9 41-6.1 45 3.8 44 2.4V26Z"
      />
    </svg>
  );
}
