import { DIETARY_LABELS, USED_DIETARY_TAGS, type DietaryTag } from "@/data/menu";

const NOTES: Record<DietaryTag, string> = {
  v: "No meat, but may contain dairy or egg.",
  spicy: "Heat you'll notice. Ask for it milder.",
  "gf-option": "Swap the bun, or take it as a lettuce wrap.",
  "21+": "Contains alcohol. ID required.",
};

const TAG_TONE: Partial<Record<DietaryTag, string>> = {
  "21+": "bg-ketchup/8 text-ketchup",
};
const DEFAULT_TONE = "bg-relish/8 text-relish";

export default function DietaryLegend() {
  return (
    <div className="rounded-card border border-char/12 bg-char/4 p-5">
      <h2 className="u-mono text-relish">Reading the menu</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {USED_DIETARY_TAGS.map((tag) => (
          <li key={tag} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span
              className={`rounded-card px-2.5 py-1 font-utility text-[0.65rem] uppercase tracking-[0.1em] ${
                TAG_TONE[tag] ?? DEFAULT_TONE
              }`}
            >
              {DIETARY_LABELS[tag]}
            </span>
            <span className="text-sm text-griddle">{NOTES[tag]}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed text-griddle">
        Grass-fed, gluten-free, Beyond, Impossible, lettuce-wrap and halal are all available on
        the burgers — just ask. Tell us about allergies when you order; the kitchen is small and
        we&rsquo;d rather hear it twice.
      </p>
    </div>
  );
}
