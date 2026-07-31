import type { Metadata } from "next";
import Link from "next/link";
import MenuNav from "@/components/menu/MenuNav";
import MenuSection from "@/components/menu/MenuSection";
import DietaryLegend from "@/components/menu/DietaryLegend";
import SectionHeading from "@/components/shared/SectionHeading";
import OrderButton from "@/components/shared/OrderButton";
import TornDivider from "@/components/shared/TornDivider";
import OrderCTA from "@/components/home/OrderCTA";
import JsonLd from "@/components/shared/JsonLd";
import { MENU_SECTIONS, MENU_FOOTNOTE, MENU_UPDATED } from "@/data/menu";
import { menuSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Burgers, chicken, sides, hand-spun shakes and kids' plates at Burger Bench in Historic Escondido and Vista Village.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema()} />

      <section className="grain bg-butcher">
        <div className="mx-auto max-w-4xl px-5 pt-12 pb-6 sm:pt-16">
          <SectionHeading
            as="h2"
            eyebrow="Counter menu"
            title="Everything on the board"
            intro="Same menu at both locations. Ground fresh, pressed to order, and out fast enough that the fries are still too hot."
          />
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <OrderButton size="lg" />
          </div>

          {/* Every dietary ask the kitchen handles, in one line. */}
          <p className="u-mono mt-7 border-y border-griddle/45 py-3 text-griddle">
            Grass-fed · Gluten-free · Beyond &amp; Impossible · Lettuce-wrap · Halal — just ask.
          </p>
        </div>

        {/* Sticky section nav sits inside the same 4xl column as the menu. */}
        <div className="mx-auto max-w-4xl px-5">
          <MenuNav />

          <div className="pb-16">
            {MENU_SECTIONS.map((section) => (
              <MenuSection key={section.id} section={section} />
            ))}
          </div>

          <div className="pb-20">
            <DietaryLegend />
            <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2">
              <p className="u-mono text-griddle">{MENU_FOOTNOTE}</p>
              <p className="u-mono text-griddle">
                Menu updated{" "}
                <time dateTime={MENU_UPDATED}>
                  {new Date(`${MENU_UPDATED}T12:00:00Z`).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </p>
            </div>
          </div>
        </div>
      </section>

      <TornDivider tone="char" edge="top" />
      <section className="grain grain-dark bg-char">
        <div className="mx-auto flex max-w-4xl flex-col gap-5 px-5 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-butcher">
              Twenty taps to go with it
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-butcher/70">
              The beer list changes weekly and leans hard on North County breweries. It lives on
              its own page.
            </p>
          </div>
          <Link
            href="/beer"
            className="shrink-0 rounded-card bg-sesame px-6 py-3 text-center font-semibold text-char transition-colors hover:bg-sesame/85"
          >
            See the tap board
          </Link>
        </div>
      </section>

      <OrderCTA />
    </>
  );
}
