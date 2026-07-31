"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LOCATION_LIST } from "@/data/locations";
import { useCruisinGrand } from "@/lib/useCruisinGrand";

type OrderButtonProps = {
  variant?: "solid" | "outline";
  size?: "sm" | "lg";
  label?: string;
  className?: string;
};

/**
 * Order Online, everywhere. Opens a popover with both locations so nobody
 * ever lands in the wrong cart. During Cruisin' Grand the Escondido row swaps
 * to a call-ahead link.
 */
export default function OrderButton({
  variant = "solid",
  size = "sm",
  label = "Order Online",
  className = "",
}: OrderButtonProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const { isActive, resumesAt } = useCruisinGrand();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        wrapRef.current?.querySelector("button")?.focus();
      }
    };

    panelRef.current?.querySelector("a")?.focus();
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const sizing = size === "lg" ? "px-7 py-3.5 text-base" : "px-4 py-2 text-sm";
  const tone = variant === "solid" ? "btn-primary" : "btn-secondary";

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        className={`btn ${tone} ${sizing}`}
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 12 8"
          className={`h-2 w-3 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          className="absolute right-0 top-[calc(100%+0.6rem)] z-50 w-72 overflow-hidden rounded-card border border-char/25 bg-butcher"
        >
          <p className="u-mono border-b border-char/15 px-4 py-2.5 text-griddle">
            Pick your Bench
          </p>
          <ul>
            {LOCATION_LIST.map((loc) => {
              const paused = isActive && loc.id === "escondido";
              return (
                <li key={loc.id} className="border-b border-char/5 last:border-0">
                  <a
                    href={paused ? `tel:${loc.phoneHref}` : loc.orderUrl}
                    {...(paused ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 hover:bg-sesame/15"
                  >
                    <span className="display-expanded block font-display text-base uppercase text-char">
                      {loc.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-griddle">
                      {paused
                        ? `Cruisin' Grand — call ahead, online is back at ${resumesAt}`
                        : loc.street}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
