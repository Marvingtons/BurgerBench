/**
 * The stacking burger, drawn as line art to match the blueprint register —
 * single stroke weight, no fills. Each layer carries a `data-bb` hook the
 * preloader timeline animates. Pure markup — no animation lives here.
 */
export default function BurgerSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 176"
      className={className}
      aria-hidden="true"
      focusable="false"
      overflow="visible"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g data-bb="bun-bottom">
        <path d="M28 128h164v6c0 12-12 20-28 20H56c-16 0-28-8-28-20Z" />
      </g>

      <g data-bb="patty">
        <rect x="20" y="100" width="180" height="26" rx="13" />
        <path d="M42 108h20M78 116h24M140 109h22" strokeWidth="1.5" />
      </g>

      <g data-bb="cheese">
        <path d="M26 92h168a8 8 0 0 1 8 8v4l-22 14-22-14-22 14-22-14-22 14-22-14-22 14-22-14v-4a8 8 0 0 1 8-8Z" />
      </g>

      <g data-bb="tomato">
        <rect x="30" y="76" width="160" height="16" rx="8" />
        <path d="M70 80v8M110 78v12M150 80v8" strokeWidth="1.5" />
      </g>

      <g data-bb="lettuce">
        <path d="M22 72q14-14 28 0t28 0t28 0t28 0t28 0t26 0" />
        <path d="M22 72v12h192V72" />
      </g>

      <g data-bb="bun-top">
        <path d="M110 8c46 0 82 24 82 50 0 6-4 10-10 10H38c-6 0-10-4-10-10C28 32 64 8 110 8Z" />
        <path d="M74 38l12-4M104 28l12-2M140 36l12 4M92 54l12-3" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
