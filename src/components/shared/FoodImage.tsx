import Image from "next/image";

type FoodImageProps = {
  /** Path under /public. When absent, the styled placeholder shows instead. */
  src?: string;
  alt: string;
  /** Locks the box so real photography drops in with zero layout shift. */
  ratio?: "square" | "portrait" | "landscape" | "wide";
  /**
   * Lets the box take its height from its parent from lg up, keeping `ratio`
   * as the mobile fallback. The hero slot fills its panel this way.
   */
  stretch?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Goes on the picture itself — hover transforms belong here, not on the frame. */
  imageClassName?: string;
  /** Shown in the placeholder so the shot list is readable from the page. */
  caption?: string;
  /**
   * "duotone" pulls stock photography toward char + brass so placeholder
   * imagery reads as one set until the real shoot lands. "plain" leaves it be.
   */
  treatment?: "duotone" | "plain";
  /** Darkens the corners so type sitting over the image stays readable. */
  vignette?: boolean;
  /** The one decorative flourish: a brass keyline offset behind the frame. */
  frame?: boolean;
  /** Anything that has to sit inside the frame — a corner chip, a caption. */
  children?: React.ReactNode;
};

const RATIO: Record<NonNullable<FoodImageProps["ratio"]>, string> = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

/**
 * Every photo slot on the site. Aspect-ratio locked with a char-coloured
 * placeholder, so the page height never moves when real images land.
 */
export default function FoodImage({
  src,
  alt,
  ratio = "landscape",
  stretch = false,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className = "",
  imageClassName = "",
  caption,
  treatment = "duotone",
  vignette = false,
  frame = false,
  children,
}: FoodImageProps) {
  return (
    <div className={`relative ${className}`}>
      {frame && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-card border-[1.5px] border-sesame/70"
        />
      )}

      <div
        className={`relative overflow-hidden rounded-card bg-char ${RATIO[ratio]} ${
          stretch ? "h-full lg:aspect-auto" : ""
        }`}
      >
        {src ? (
          <>
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className={`object-cover ${treatment === "duotone" ? "saturate-[0.55] contrast-[1.05]" : ""} ${imageClassName}`}
            />
            {treatment === "duotone" && (
              <span aria-hidden="true" className="absolute inset-0 bg-char/35 mix-blend-multiply" />
            )}
          </>
        ) : (
          <div className={`absolute inset-0 ${imageClassName}`} role="img" aria-label={alt}>
            <span
              aria-hidden="true"
              className="grid h-full w-full place-content-center gap-2 p-6 text-center"
            >
              <span className="u-mono text-cream-ink/70">Photo</span>
              <span className="u-mono text-cream-ink/70">{caption ?? alt}</span>
            </span>
          </div>
        )}

        {vignette && <span aria-hidden="true" className="vignette" />}
        <span aria-hidden="true" className="grain-image" />
        {children}
      </div>
    </div>
  );
}
