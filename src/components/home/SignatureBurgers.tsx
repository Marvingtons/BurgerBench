"use client";

import { useRef } from "react";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import FoodImage from "@/components/shared/FoodImage";
import {
  DIETARY_LABELS,
  formatPrice,
  SIGNATURE_ITEMS,
  type DietaryTag,
  type MenuItem,
} from "@/data/menu";
import { getImage, MENU_ITEM_IMAGES } from "@/data/images";
import { revealOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

const TAG_TONE: Partial<Record<DietaryTag, string>> = {
  "21+": "bg-ketchup/8 text-ketchup",
};
const DEFAULT_TONE = "bg-relish/8 text-relish";

function priceOf(item: MenuItem): string | null {
  return item.priceLabel ?? (item.price !== undefined ? formatPrice(item.price) : null);
}

/** The manifest's photograph for a menu item, if one exists. */
function photo(itemId: string) {
  const id = MENU_ITEM_IMAGES[itemId];
  return id ? getImage(id) : undefined;
}

export default function SignatureBurgers() {
  const rootRef = useRef<HTMLElement>(null);

  useGsapLayoutEffect(() => revealOnScroll(rootRef.current, "[data-card]", { stagger: 0.1 }), []);

  return (
    <section ref={rootRef} className="grain bg-butcher">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Off the flat-top"
            title="Four we’d put our name on"
            intro="Handmade angus on brioche baked daily in Poway, pressed to order. Plus the one thing you won’t find anywhere else."
          />
          <Link href="/menu" className="btn btn-secondary px-5 py-2.5 text-sm">
            Full menu
          </Link>
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_ITEMS.map((item) => {
            const price = priceOf(item);
            return (
              <li key={item.id} data-card>
                {/*
                  The photograph comes from the manifest by item id, never from
                  a path written here. The Beer Float has no photograph of the
                  Beer Float, so it keeps the placeholder rather than borrowing
                  another dessert's picture and calling it one.
                */}
                <FoodImage
                  src={photo(item.id)?.src}
                  alt={photo(item.id)?.alt ?? item.name}
                  ratio="portrait"
                  caption={item.name}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="mt-4 flex items-baseline gap-3">
                  <h3 className="font-display text-xl leading-tight font-extrabold text-char">
                    {item.name}
                  </h3>
                  {price && (
                    <span className="ml-auto shrink-0 font-utility text-sm text-char tabular-nums">
                      {price}
                    </span>
                  )}
                </div>
                {/* Thin brass rule under the name. */}
                <span aria-hidden="true" className="mt-2 block h-px w-full bg-sesame/60" />
                <p className="mt-3 text-sm leading-relaxed text-griddle">
                  {item.homeBlurb ?? item.description}
                </p>
                {item.tags && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className={`rounded-card px-2.5 py-1 font-utility text-[0.65rem] uppercase tracking-[0.1em] ${
                          TAG_TONE[tag] ?? DEFAULT_TONE
                        }`}
                      >
                        {DIETARY_LABELS[tag]}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <p className="u-mono mt-12 border-y border-griddle/45 py-3 text-griddle">
          Grass-fed · Gluten-free · Beyond &amp; Impossible · Lettuce-wrap · Halal. Just ask.
        </p>
      </div>
    </section>
  );
}
