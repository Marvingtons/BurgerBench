"use client";

import { useRef } from "react";
import { LOCATION_LIST } from "@/data/locations";
import { useLocation } from "@/context/LocationContext";

type LocationSwitcherProps = {
  /** "bar" is the compact header pill; "panel" is the larger in-page control. */
  variant?: "bar" | "panel";
  tone?: "light" | "dark";
  label?: string;
  className?: string;
};

/**
 * Segmented pill control. Drives hours, phone, address, order links and the
 * tap board — so it behaves like a radio group, arrow keys and all.
 */
export default function LocationSwitcher({
  variant = "bar",
  tone = "light",
  label = "Choose a location",
  className = "",
}: LocationSwitcherProps) {
  const { locationId, setLocationId } = useLocation();
  const groupRef = useRef<HTMLDivElement>(null);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const index = LOCATION_LIST.findIndex((loc) => loc.id === locationId);
    const next = LOCATION_LIST[(index + (forward ? 1 : -1) + LOCATION_LIST.length) % LOCATION_LIST.length];
    setLocationId(next.id);
    groupRef.current?.querySelectorAll("button")[LOCATION_LIST.indexOf(next)]?.focus();
  };

  const dark = tone === "dark";
  const big = variant === "panel";

  return (
    <div
      ref={groupRef}
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={`inline-flex rounded-card p-1 ${
        dark ? "bg-butcher/15" : "bg-char/8"
      } ${className}`}
    >
      {LOCATION_LIST.map((loc) => {
        const active = loc.id === locationId;
        return (
          <button
            key={loc.id}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => setLocationId(loc.id)}
            className={`rounded-card font-utility transition-colors ${
              big ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs"
            } ${
              active
                ? "bg-sesame text-char"
                : dark
                  ? "text-butcher/70 hover:text-butcher"
                  : "text-griddle hover:text-char"
            }`}
          >
            {loc.name}
          </button>
        );
      })}
    </div>
  );
}
