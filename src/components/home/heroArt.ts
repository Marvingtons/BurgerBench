/**
 * Hero art direction.
 *
 * "photo"     — default. A large art-directed photography slot on the char
 *               panel: duotone, vignette, grain, offset brass keyline.
 * "blueprint" — variant. A scroll-scrubbed exploded burger drawn as thin
 *               single-weight line art with mono callouts. Technical drawing,
 *               not illustration.
 * "video"     — current. The sizzle loop, gated on the preloader hand-off and
 *               scrubbed on scroll. Poster frame stands in under reduced
 *               motion or if autoplay is refused.
 *
 * Flip this constant to switch. All three share the same panel geometry, so
 * nothing else in the hero has to change.
 */
export type HeroArtVariant = "photo" | "blueprint" | "video";

export const HERO_ART: HeroArtVariant = "video";
