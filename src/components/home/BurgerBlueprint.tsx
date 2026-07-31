/**
 * Exploded burger as a technical drawing: one stroke weight, no fills, mono
 * callouts. This is the permitted illustration register — blueprint, not
 * cartoon. Each layer carries a `data-bb` hook so the hero can scrub it apart
 * on scroll.
 */

const CALLOUTS: { y: number; text: string }[] = [
  { y: 60, text: "brioche · buttered + griddled" },
  { y: 128, text: "butter lettuce" },
  { y: 182, text: "vine tomato" },
  { y: 222, text: "aged white cheddar" },
  { y: 292, text: "fresh-ground chuck · 80/20" },
  { y: 378, text: "toasted heel" },
];

export default function BurgerBlueprint({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 440"
      className={`w-full text-cream-ink ${className}`}
      role="img"
      aria-label="Exploded diagram of a Burger Bench burger, drawn as a technical illustration"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g data-bb="bun-top" opacity="0.9">
        <path d="M40 88C40 46 89 24 150 24s110 22 110 64Z" />
        <path d="M108 54l11-4M139 45l11-2M173 52l11 3" />
      </g>

      <g data-bb="lettuce" opacity="0.9">
        <path d="M40 124q16-16 32 0t32 0t32 0t32 0t32 0t32 0t28 0" />
        <path d="M40 124v12h224v-12" />
      </g>

      <g data-bb="tomato" opacity="0.9">
        <ellipse cx="150" cy="180" rx="106" ry="17" />
        <ellipse cx="150" cy="180" rx="86" ry="10" />
        <path d="M96 176v8M150 172v16M204 176v8" />
      </g>

      <g data-bb="cheese" opacity="0.9">
        <path d="M46 214h208v10l-26 16-26-16-26 16-26-16-26 16-26-16-26 16-26-16Z" />
      </g>

      <g data-bb="patty" opacity="0.9">
        <rect x="40" y="270" width="220" height="44" rx="22" />
        <path d="M70 284h22M104 298h28M166 286h26M198 300h20" />
      </g>

      <g data-bb="bun-bottom" opacity="0.9">
        <path d="M40 358h220v10c0 22-30 34-110 34s-110-12-110-34Z" />
      </g>

      {/* Callouts read as a spec sheet. Hidden on the narrowest screens, where
          they'd render below legible size. */}
      <g className="hidden sm:block" opacity="0.55">
        {CALLOUTS.map((callout) => (
          <g key={callout.text}>
            <path d={`M266 ${callout.y}h24`} strokeWidth="1" />
            <circle cx="292" cy={callout.y} r="1.8" strokeWidth="1" />
            <text
              x="300"
              y={callout.y + 4}
              className="font-utility"
              fontSize="11"
              letterSpacing="0.1em"
              fill="currentColor"
              stroke="none"
            >
              {callout.text.toUpperCase()}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
