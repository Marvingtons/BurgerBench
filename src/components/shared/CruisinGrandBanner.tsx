"use client";

import { LOCATIONS } from "@/data/locations";
import { useCruisinGrand } from "@/lib/useCruisinGrand";

/**
 * Appears on its own, Friday evenings in season, and disappears on its own.
 * Nobody at the restaurant has to remember anything.
 */
export default function CruisinGrandBanner() {
  const { isActive, resumesAt } = useCruisinGrand();
  if (!isActive) return null;

  const escondido = LOCATIONS.escondido;

  return (
    <aside
      aria-label="Cruisin' Grand notice"
      className="bg-sesame text-char"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm leading-snug">
          <span className="font-display font-extrabold">
            It&rsquo;s Cruisin&rsquo; Grand night on Grand Ave.
          </span>{" "}
          Come order at the counter in Escondido — online ordering is back at {resumesAt}.
        </p>
        <a
          href={`tel:${escondido.phoneHref}`}
          className="shrink-0 rounded-card bg-char px-4 py-2 text-center font-utility text-sm text-butcher transition-colors hover:bg-char/85"
        >
          Call ahead {escondido.phone}
        </a>
      </div>
    </aside>
  );
}
