"use client";

import { useRef } from "react";
import MenuItemCard from "./MenuItemCard";
import type { MenuSection as MenuSectionData } from "@/data/menu";
import { revealOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

export default function MenuSection({ section }: { section: MenuSectionData }) {
  const rootRef = useRef<HTMLElement>(null);

  useGsapLayoutEffect(
    () => revealOnScroll(rootRef.current, "[data-menu-item]", { stagger: 0.05, y: 20 }),
    [],
  );

  return (
    <section
      ref={rootRef}
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-[var(--anchor-offset)] py-10 first:pt-2"
    >
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-char pb-3">
        <h2
          id={`${section.id}-title`}
          className="font-display text-3xl font-extrabold text-char sm:text-4xl"
        >
          {section.title}
        </h2>
        <span className="font-utility text-eyebrow uppercase text-griddle">
          {section.items.length} items
        </span>
      </div>

      {section.pricing && (
        <p className="mt-3 font-utility text-sm text-char tabular-nums">{section.pricing}</p>
      )}

      {section.note && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-griddle italic">
          {section.note}
        </p>
      )}

      <ul className="mt-2 divide-y divide-char/10">
        {section.items.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
