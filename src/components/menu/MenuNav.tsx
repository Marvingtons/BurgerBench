"use client";

import { useEffect, useRef, useState } from "react";
import { MENU_SECTIONS } from "@/data/menu";

/**
 * Sticky in-page nav with scroll-spy. IntersectionObserver rather than
 * ScrollTrigger — this is navigation state, not animation, and it costs
 * nothing when the user prefers reduced motion.
 */
export default function MenuNav() {
  const [activeId, setActiveId] = useState<string>(MENU_SECTIONS[0].id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = MENU_SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Whichever tracked section is highest on screen wins.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      // Band just below the sticky bars, so the active pill matches what you read.
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keep the active pill in view on narrow screens.
  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(`[data-nav="${activeId}"]`);
    active?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [activeId]);

  return (
    <nav
      aria-label="Menu sections"
      className="sticky top-[var(--header-h)] z-40 -mx-5 border-b border-char/10 bg-butcher/95 px-5 backdrop-blur-sm"
    >
      <ul
        ref={listRef}
        className="flex gap-2 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {MENU_SECTIONS.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                data-nav={section.id}
                aria-current={active ? "true" : undefined}
                className={`block rounded-card px-4 py-2 font-utility text-xs whitespace-nowrap transition-colors ${
                  active
                    ? "bg-char text-butcher"
                    : "border border-char/20 text-char/75 hover:text-char"
                }`}
              >
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
