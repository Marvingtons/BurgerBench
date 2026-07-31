import Link from "next/link";
import SectionHeading from "./SectionHeading";
import OrderButton from "./OrderButton";

/**
 * Temporary shell for pages landing in Phases 2–4. Real content replaces the
 * whole component — nothing here is meant to ship.
 */
export default function PagePlaceholder({
  eyebrow,
  title,
  intro,
  phase,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  phase: string;
}) {
  return (
    <section className="grain bg-butcher">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} as="h2" />
        <p className="mt-8 inline-block rounded-card border-2 border-dashed border-griddle/40 px-5 py-3 font-utility text-xs uppercase tracking-[0.14em] text-griddle">
          Coming in {phase}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <OrderButton size="lg" />
          <Link
            href="/"
            className="rounded-card border-2 border-char px-6 py-3.5 font-semibold text-char transition-colors hover:bg-char hover:text-butcher"
          >
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
