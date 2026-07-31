"use client";

import { useRef } from "react";
import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";
import FoodImage from "@/components/shared/FoodImage";
import { revealOnScroll, useGsapLayoutEffect } from "@/lib/gsap";

const POINTS = [
  {
    title: "Ground fresh, never frozen",
    body: "Beef ground for us and delivered through the week, produce from growers down the road, buns baked local. CLIENT: confirm suppliers for the Local page.",
  },
  {
    title: "Ocean Friendly Restaurant",
    body: "Certified by the Surfrider Foundation — no styrofoam, no plastic bags, reusable tableware for dine-in and straws only if you ask.",
  },
  {
    title: "We give back to our two blocks",
    body: "Fundraiser nights for North County schools and teams, and we show up for Cruisin’ Grand and Vista Village every season.",
  },
];

export default function LocalStory() {
  const rootRef = useRef<HTMLElement>(null);

  useGsapLayoutEffect(
    () => revealOnScroll(rootRef.current, "[data-point]", { stagger: 0.09 }),
    [],
  );

  return (
    <section ref={rootRef} className="grain bg-butcher">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="North County, specifically"
            title="Local isn’t a word we put on a wall"
            intro="Two family-owned rooms, two downtowns, and a supply list that mostly fits inside a twenty-mile drive."
          />
          <ul className="mt-9 space-y-7">
            {POINTS.map((point) => (
              <li key={point.title} data-point className="border-l-2 border-relish pl-5">
                <h3 className="font-display text-lg font-extrabold text-char">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-griddle">{point.body}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/local"
            className="mt-9 inline-flex rounded-card border-2 border-char px-6 py-3 font-semibold text-char transition-colors hover:bg-char hover:text-butcher"
          >
            Who we work with
          </Link>
        </div>

        <div className="order-1 lg:order-2">
          <FoodImage
            alt="The dining room on Grand Ave, mid-service"
            ratio="portrait"
            caption="dining room / kitchen editorial shot"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
