import BenchMark from "@/components/brand/BenchMark";

/** The header and footer slot. Also the preloader's landing size. */
export const LOGO_MARK_PX = 28;

type LogoProps = {
  /**
   * Marks this instance as the preloader's landing slot. Exactly one per page
   * — the header — or the hand-off has two places to fly to.
   */
  landing?: boolean;
  className?: string;
};

/**
 * The lockup: the bench mark beside the two-line wordmark. Same seven paths as
 * the preloader draws, at 28px — `size` keeps the line at LINE_PX so the small
 * mark carries the same weight the big one does.
 */
export default function Logo({ landing = false, className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BenchMark
        {...(landing ? { "data-bb-logo": "" } : {})}
        size={LOGO_MARK_PX}
        className="shrink-0"
      />
      <span className="display-expanded font-display text-[0.95rem] leading-[1] uppercase">
        Burger
        <br />
        Bench
      </span>
    </span>
  );
}
