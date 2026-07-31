import { PRESS } from "@/data/press";

/**
 * Press strip. Text-set "logos" for now — grayscale, colour on hover — so the
 * real lockups can drop straight in without touching layout.
 * CLIENT: supply logo SVGs for Food & Wine, Yelp, TripAdvisor, Nextdoor, Surfrider.
 */
export default function AwardBanner() {
  return (
    <section aria-label="Awards and press" className="border-y border-char/10 bg-butcher">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <p className="text-center font-utility text-eyebrow uppercase text-griddle">
          Recognized by
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
          {PRESS.map((item) => (
            <li key={item.id} className="group text-center">
              <p className="font-display text-base leading-tight font-extrabold text-griddle transition-colors group-hover:text-char">
                {item.outlet}
              </p>
              <p className="mt-1 text-xs leading-snug text-griddle transition-colors group-hover:text-relish">
                {item.award}
              </p>
              <p className="mt-1 font-utility text-[0.65rem] text-griddle">{item.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
