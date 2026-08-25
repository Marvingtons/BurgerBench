import BenchLogo from "@/components/brand/BenchLogo";

/** The header's emblem slot. Also the size the preloader's flight lands at. */
export const LOGO_EMBLEM_PX = 32;

type LogoProps = {
  /**
   * Marks this instance as the preloader's landing slot. Exactly one per page
   * — the header — or the hand-off has two places to fly to.
   */
  landing?: boolean;
  /**
   * "lockup" is the client's full three-row artwork, wordmarks and all. Use it
   * wherever there is room to set it above about 90px tall; below that its own
   * lettering falls under 6px and stops being legible.
   * "emblem" crops to the burger and its bench, beside the wordmark in type.
   */
  variant?: "emblem" | "lockup";
  className?: string;
};

/**
 * The logo, in the two forms the site uses it.
 *
 * The full lockup can't go in a 40px nav bar: its wordmark bands are 17 of the
 * artwork's 123.4 units, so at header height they render around 5px tall. The
 * emblem carries the identity at that size and the name is set in Archivo
 * beside it.
 */
export default function Logo({
  landing = false,
  variant = "emblem",
  className = "",
}: LogoProps) {
  if (variant === "lockup") {
    return <BenchLogo className={`h-auto w-full ${className}`} />;
  }

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BenchLogo
        {...(landing ? { "data-bb-logo": "" } : {})}
        variant="emblem"
        style={{ height: LOGO_EMBLEM_PX }}
        className="w-auto shrink-0"
      />
      <span className="display-expanded font-display text-[0.95rem] leading-[1] uppercase">
        Burger
        <br />
        Bench
      </span>
    </span>
  );
}
