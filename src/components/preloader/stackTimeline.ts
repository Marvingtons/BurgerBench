import type { Step } from "@/lib/gsap";

/**
 * The stack: bottom bun up, patty drops and squashes, cheese drapes, tomato,
 * lettuce, top bun lands last and settles. Finishes at 2.06s.
 */
export function buildStack(): Step[] {
  return [
    {
      target: '[data-bb="bun-bottom"]',
      from: { yPercent: 140, opacity: 0 },
      to: { yPercent: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" },
      at: 0,
    },
    {
      target: '[data-bb="patty"]',
      from: { y: -160, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.42, ease: "power2.in" },
      at: 0.3,
    },
    {
      target: '[data-bb="patty"]',
      to: {
        scaleY: 0.62,
        scaleX: 1.12,
        duration: 0.09,
        transformOrigin: "50% 100%",
        ease: "power1.out",
      },
      at: 0.72,
    },
    {
      target: '[data-bb="patty"]',
      to: { scaleY: 1, scaleX: 1, duration: 0.48, ease: "elastic.out(1, 0.45)" },
      at: 0.81,
    },
    {
      target: '[data-bb="cheese"]',
      from: { scaleY: 0, opacity: 0, transformOrigin: "50% 0%" },
      to: { scaleY: 1, opacity: 1, duration: 0.38, ease: "power2.out" },
      at: 0.82,
    },
    {
      target: '[data-bb="tomato"]',
      from: { y: -70, opacity: 0, rotate: -5 },
      to: { y: 0, opacity: 1, rotate: 0, duration: 0.34, ease: "back.out(1.8)" },
      at: 1.02,
    },
    {
      target: '[data-bb="lettuce"]',
      from: { y: -70, opacity: 0, scaleX: 0.88 },
      to: { y: 0, opacity: 1, scaleX: 1, duration: 0.34, ease: "back.out(2)" },
      at: 1.18,
    },
    {
      target: '[data-bb="bun-top"]',
      from: { y: -220, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.42, ease: "power3.in" },
      at: 1.3,
    },
    { target: '[data-bb="bun-top"]', to: { y: -6, duration: 0.12, ease: "power2.out" }, at: 1.72 },
    { target: '[data-bb="bun-top"]', to: { y: 0, duration: 0.22, ease: "bounce.out" }, at: 1.84 },
  ];
}

/** The stack shrinks onto the header logo, then the overlay clears. */
export const MORPH_AT = 2.05;
export const FADE_AT = 2.2;
