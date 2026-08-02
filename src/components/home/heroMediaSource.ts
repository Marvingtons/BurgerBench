/**
 * What the hero plays.
 *
 * "poster" — the still, for when the loop isn't cut yet or isn't worth its
 *            bytes on a given build.
 * "video"  — the sizzle loop. Muted, looping, gated on the preloader hand-off.
 *
 * Both render into the same box and both cover it, so the clip-path expansion
 * and every measurement around it behave identically. Flipping this constant
 * is the whole switch.
 */
export type HeroMediaSource = "poster" | "video";

export const HERO_MEDIA: HeroMediaSource = "video";
