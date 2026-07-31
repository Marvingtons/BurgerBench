/**
 * Hero art direction.
 *
 * "photo"     — default. A large art-directed photography slot on the char
 *               panel: duotone, vignette, grain, offset brass keyline.
 * "blueprint" — variant. A scroll-scrubbed exploded burger drawn as thin
 *               single-weight line art with mono callouts. Technical drawing,
 *               not illustration.
 * "video"     — variant. The sizzle-loop slot. Falls back to the poster frame
 *               until a real loop is supplied.
 *
 * Flip this constant to switch. All three share the same panel geometry, so
 * nothing else in the hero has to change.
 */
export type HeroArtVariant = "photo" | "blueprint" | "video";

export const HERO_ART: HeroArtVariant = "photo";
