import Image from "next/image";
import { DIETARY_LABELS, formatPrice, type DietaryTag, type MenuItem } from "@/data/menu";
import { BLUR_DATA_URL, getImage, MENU_ITEM_IMAGES } from "@/data/images";

/** 21+ is a legal notice, not a dietary note — it gets the oxblood. */
const TAG_TONE: Partial<Record<DietaryTag, string>> = {
  "21+": "bg-ketchup/8 text-ketchup",
};
const DEFAULT_TONE = "bg-relish/8 text-relish";

/**
 * One line off the counter menu: name, dotted leader, price in the utility
 * face. Items priced at section level (sliders) carry no leader at all.
 *
 * A small square thumb appears only where the item is featured AND the
 * manifest has a photograph of that exact dish. The page is a printed counter
 * menu; a picture against every line would turn it into a delivery app.
 */
export default function MenuItemCard({ item }: { item: MenuItem }) {
  const price = item.priceLabel ?? (item.price !== undefined ? formatPrice(item.price) : null);
  const imageId = item.featured ? MENU_ITEM_IMAGES[item.id] : undefined;
  const photo = imageId ? getImage(imageId) : undefined;

  return (
    <li data-menu-item className="flex gap-4 py-5">
      {photo && (
        <div className="relative size-16 shrink-0 overflow-hidden rounded-card bg-char sm:size-20">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="80px"
            loading="lazy"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            className="object-cover"
          />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-1">
          <h3 className="font-display text-lg leading-tight font-extrabold text-char sm:text-xl">
            {item.name}
          </h3>
          {price && (
            <>
              <span aria-hidden="true" className="leader" />
              <span className="font-utility text-sm text-char tabular-nums sm:text-base">
                {price}
              </span>
            </>
          )}
        </div>

        {item.description && (
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-griddle">
            {item.description}
          </p>
        )}

        {item.tags && item.tags.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-card px-2.5 py-1 font-utility text-[0.65rem] tracking-[0.1em] uppercase ${
                  TAG_TONE[tag] ?? DEFAULT_TONE
                }`}
              >
                {DIETARY_LABELS[tag]}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
