"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LOCATION_LIST } from "@/data/locations";
import { NAV, FOOTER_LINKS } from "./nav";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

export default function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="bb-mobile-nav"
      className="grain grain-dark border-t border-butcher/10 bg-char text-butcher lg:hidden"
    >
      <nav aria-label="Main" className="px-5 py-4">
        <ul className="flex flex-col">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b border-butcher/10 py-3 font-display text-2xl font-extrabold ${
                    active ? "text-sesame" : "text-butcher"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {LOCATION_LIST.map((loc) => (
            <a
              key={loc.id}
              href={loc.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="rounded-card bg-sesame px-4 py-3 text-char"
            >
              <span className="display-expanded block font-display uppercase">
                Order {loc.name}
              </span>
              {/* Full-strength char: at /70 over brass this drops to 3.52:1. */}
              <span className="font-utility text-xs text-char">{loc.hours}</span>
            </a>
          ))}
        </div>

        <ul className="mt-5 flex gap-5">
          {FOOTER_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className="font-utility text-xs uppercase tracking-[0.14em] text-butcher/65"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
