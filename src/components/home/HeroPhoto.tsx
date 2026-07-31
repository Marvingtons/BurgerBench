import FoodImage from "@/components/shared/FoodImage";

/**
 * Variant A — the default. One big art-directed shot on the char panel.
 * CLIENT: overhead or 3/4 hero burger on a dark surface, shot tight, warm
 * light from one side. Everything else here binds stock to the palette until
 * that lands.
 */
export default function HeroPhoto() {
  return (
    <div className="w-full max-w-lg lg:max-w-none">
      <FoodImage
        alt="The Bench Burger, built and photographed on a dark surface"
        ratio="portrait"
        caption="hero burger — overhead or 3/4, dark ground"
        sizes="(min-width: 1024px) 45vw, 100vw"
        priority
        treatment="duotone"
        vignette
        frame
      />
      <p className="u-mono mt-6 text-cream-ink/70">
        Fresh-ground chuck · 80/20 · pressed to order
      </p>
    </div>
  );
}
