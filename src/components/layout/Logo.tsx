/**
 * Wordmark with a line-drawn stacked mark — same technical-drawing register as
 * the blueprint hero variant, no fills. `data-bb-logo` is the landing target
 * the preloader flies its burger into; don't rename it.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <svg
        data-bb-logo
        viewBox="0 0 40 40"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 15c0-5.5 5.8-9.5 13-9.5S33 9.5 33 15Z" />
        <path d="M15 11.5l3-1M22 9.5l3-.6" strokeWidth="1.3" />
        <rect x="6" y="19" width="28" height="6.5" rx="3.25" />
        <path d="M6 29.5h28v1.5c0 2.8-4 4.5-14 4.5S6 33.8 6 31Z" />
      </svg>
      <span className="display-expanded font-display text-[0.95rem] leading-[1] uppercase">
        Burger
        <br />
        Bench
      </span>
    </span>
  );
}
