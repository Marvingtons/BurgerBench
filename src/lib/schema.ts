import { LOCATION_LIST, SITE, type Location } from "@/data/locations";
import { PRESS } from "@/data/press";
import { MENU_SECTIONS, MENU_UPDATED, type DietaryTag, type MenuItem } from "@/data/menu";

/**
 * JSON-LD builders. Plain objects in, plain objects out — rendered by
 * <JsonLd> so nothing here ever touches the DOM or a Node API.
 */

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    slogan: SITE.tagline,
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    award: PRESS.map((item) => `${item.outlet} — ${item.award} (${item.year})`),
  };
}

export function restaurantSchema(location: Location): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE.url}/locations#${location.id}`,
    name: location.fullName,
    parentOrganization: { "@id": `${SITE.url}/#organization` },
    url: `${SITE.url}/locations`,
    telephone: location.phone,
    servesCuisine: ["Burgers", "American"],
    priceRange: "$$",
    acceptsReservations: false,
    hasMenu: `${SITE.url}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.geo.lat,
      longitude: location.geo.lng,
    },
    openingHoursSpecification: location.openingHours.map((block) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: block.days,
      opens: block.opens,
      closes: block.closes,
    })),
    potentialAction: {
      "@type": "OrderAction",
      target: { "@type": "EntryPoint", urlTemplate: location.orderUrl },
      deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModePickUp",
    },
    award: `${PRESS[0].outlet} — ${PRESS[0].award} (${PRESS[0].year})`,
  };
}

export function allRestaurantSchemas(): Json[] {
  return LOCATION_LIST.map(restaurantSchema);
}

/**
 * Only claims a diet where the item is one as served. "GF bun available" is an
 * option, not a property of the dish, so it is deliberately not mapped.
 */
const DIET_URLS: Partial<Record<DietaryTag, string>> = {
  v: "https://schema.org/VegetarianDiet",
};

/**
 * Sliders are priced by the section and wings have two sizes, so a numeric
 * `price` is only emitted when one actually exists — a fabricated number in
 * structured data is worse than none.
 */
function offerFor(item: MenuItem): Json | null {
  if (item.price !== undefined) {
    return { "@type": "Offer", price: item.price.toFixed(2), priceCurrency: "USD" };
  }
  if (item.priceLabel) {
    return { "@type": "Offer", priceCurrency: "USD", description: item.priceLabel };
  }
  return null;
}

function menuItemSchema(item: MenuItem): Json {
  const diets = (item.tags ?? []).map((tag) => DIET_URLS[tag]).filter(Boolean);
  const offers = offerFor(item);
  return {
    "@type": "MenuItem",
    name: item.name,
    ...(item.description ? { description: item.description } : {}),
    ...(offers ? { offers } : {}),
    ...(diets.length ? { suitableForDiet: diets } : {}),
  };
}

export function menuSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE.url}/menu#menu`,
    name: `${SITE.name} Menu`,
    url: `${SITE.url}/menu`,
    inLanguage: "en-US",
    dateModified: MENU_UPDATED,
    hasMenuSection: MENU_SECTIONS.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      ...(section.note ? { description: section.note } : {}),
      hasMenuItem: section.items.map(menuItemSchema),
    })),
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}
