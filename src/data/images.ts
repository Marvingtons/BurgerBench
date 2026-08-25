/**
 * The photography manifest.
 *
 * Every file in /public/images, categorised by what is actually in the frame
 * — each one was opened and looked at, not inferred from its filename. Alt
 * text describes what is visible and nothing else; no marketing copy.
 *
 * Components never hardcode a path. They ask for a category or an id, so a
 * better shot can replace a worse one here and land everywhere at once.
 *
 * The source set contains nine duplicate pairs: the same photograph at roughly
 * 300–500px and again at ~2500px. Only the large cut of each is listed. The
 * small ones are left on disk and unreferenced.
 */

export type ImageCategory =
  | "hero"
  | "signature-bench-burger"
  | "signature-taco-burger"
  | "signature-golden-rooster"
  | "signature-beer-float"
  | "menu-burgers"
  | "menu-melts"
  | "menu-sides"
  | "menu-salads"
  | "menu-shakes"
  | "beer-taps"
  | "interior-escondido"
  | "interior-vista"
  | "exterior"
  | "group-dining"
  | "local-community"
  | "team"
  | "uncategorized";

export type SiteImage = {
  id: string;
  src: string;
  width: number;
  height: number;
  category: ImageCategory;
  orientation: "landscape" | "portrait" | "square";
  /** "hero-grade" is sharp, well lit and safe at full width. */
  quality: "hero-grade" | "standard";
  /** Factual description of the frame's contents. */
  alt: string;
  /** Anything a future reader needs to know about this file. */
  note?: string;
};

const dir = "/images/";

export const IMAGES: SiteImage[] = [
  /* ---- Signature burgers ------------------------------------------------ */
  {
    id: "bench-burger",
    src: `${dir}The+Bench+Burger.jpg.webp`,
    width: 2500,
    height: 1667,
    category: "signature-bench-burger",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "The Bench Burger: bacon, blue cheese, melted Jack, crispy onion straws and arugula on a brioche bun, beside a Burger Bench pint",
  },
  {
    id: "golden-rooster",
    src: `${dir}IMG_5201.jpg_1.webp`,
    width: 2500,
    height: 2500,
    category: "signature-golden-rooster",
    orientation: "square",
    quality: "hero-grade",
    alt: "The Golden Rooster: crispy fried chicken with sweet pickled slaw, sliced green apple and sriracha aioli on a brioche bun",
  },
  {
    id: "taco-burger",
    src: `${dir}TacoBurger.png.webp`,
    width: 500,
    height: 331,
    category: "signature-taco-burger",
    orientation: "landscape",
    quality: "standard",
    alt: "Taco burger topped with pico de gallo, cilantro aioli and crisp tortilla strips",
    note: "Only exists at 500x331. Fine as a card thumb, too small for anything full-bleed. CLIENT: a high-res cut would help.",
  },

  /* ---- Burgers and birds ------------------------------------------------ */
  {
    id: "classic-burger",
    src: `${dir}ClassicBurger.jpg.webp`,
    width: 1080,
    height: 957,
    category: "menu-burgers",
    orientation: "square",
    quality: "hero-grade",
    alt: "The Classic: American cheese, lettuce, tomato and grilled onions on a brioche bun, with fries and a Burger Bench pint",
  },
  {
    id: "chorizo-diablo",
    src: `${dir}Diablo+2.JPG_1.webp`,
    width: 2500,
    height: 1875,
    category: "menu-burgers",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Close-up of the Chorizo Diablo: chorizo patty, grilled green peppers, cream cheese and melted cheddar",
  },
  {
    id: "fried-chicken-sandwich",
    src: `${dir}FriedChix.jpg.webp`,
    width: 1080,
    height: 867,
    category: "menu-burgers",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Fried chicken sandwich with bacon, lettuce and tomato on a brioche bun, served with fries and a pint",
  },
  {
    id: "banh-mi-burger",
    src: `${dir}BanhMiBurger.jpg.webp`,
    width: 1080,
    height: 720,
    category: "menu-burgers",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Burger topped with pickled carrot and daikon, cucumber, jalapeño and cilantro on a brioche bun",
    note: "Not on the current menu. Off-menu or seasonal.",
  },
  {
    id: "lettuce-wrap-burger",
    src: `${dir}LetticeWrapBurger.jpg.webp`,
    width: 2500,
    height: 2878,
    category: "menu-burgers",
    orientation: "portrait",
    quality: "hero-grade",
    alt: "Burger wrapped in iceberg lettuce instead of a bun, with cheddar, avocado, grilled mushrooms and tomato",
    note: "The only shot that illustrates the lettuce-wrap option named in the dietary line.",
  },

  /* ---- Salads, sides, shakes -------------------------------------------- */
  {
    id: "chicken-cobb",
    src: `${dir}IMG_6447.jpg.webp`,
    width: 2500,
    height: 2500,
    category: "menu-salads",
    orientation: "square",
    quality: "hero-grade",
    alt: "Grilled chicken Cobb salad with bacon, egg, blue cheese, tomato and avocado, beside an iced tea",
  },
  {
    id: "truffle-fries",
    src: `${dir}IMG_5199.jpg_1.webp`,
    width: 2500,
    height: 3333,
    category: "menu-sides",
    orientation: "portrait",
    quality: "hero-grade",
    alt: "Truffle parmesan fries scattered with grated parmesan and parsley, with two dipping sauces",
    note: "1.53MB. Largest file in the set.",
  },
  {
    id: "crispy-tots",
    src: `${dir}TaterTots_closup.jpg.webp`,
    width: 1080,
    height: 830,
    category: "menu-sides",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Bowl of crispy tots beside a Burger Bench pint against a brick wall",
  },
  {
    id: "shake-trio",
    src: `${dir}Kids+Shake.jpg.webp`,
    width: 2500,
    height: 2500,
    category: "menu-shakes",
    orientation: "square",
    quality: "hero-grade",
    alt: "Three milkshakes topped with whipped cream, lined up against a brick wall",
  },
  {
    id: "salted-caramel-shake",
    src: `${dir}SaltedCarmelShake.jpg_1.webp`,
    width: 782,
    height: 1080,
    category: "menu-shakes",
    orientation: "portrait",
    quality: "hero-grade",
    alt: "Salted caramel pretzel shake in a glass mug with caramel drizzle, crushed pretzel and whipped cream",
  },

  /* ---- Beer -------------------------------------------------------------- */
  {
    id: "tap-handles",
    src: `${dir}20+Beer+Taps.jpg.webp`,
    width: 2500,
    height: 1667,
    category: "beer-taps",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Row of tap handles and chrome faucets along the bar",
  },
  {
    id: "beer-flights",
    src: `${dir}IMG_7668.jpg.jpeg`,
    width: 2500,
    height: 1875,
    category: "beer-taps",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Two beer flights on wooden paddles, overhead, with a basket of fries and ketchup",
  },
  {
    id: "pint-on-bar",
    src: `${dir}image_123986672.JPG.webp`,
    width: 2500,
    height: 1875,
    category: "beer-taps",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Burger Bench Escondido pint of hazy beer on the bar top",
  },

  /* ---- People ------------------------------------------------------------ */
  {
    id: "servers",
    src: `${dir}Servers.jpg.webp`,
    width: 1500,
    height: 1104,
    category: "team",
    orientation: "landscape",
    quality: "standard",
    alt: "Two Burger Bench servers holding trays of burgers, sliders, tots and onion rings in the dining room",
    note: "Identifiable staff. CLIENT: confirm they are happy to appear on the site.",
  },

  /* ---- Uncategorised -----------------------------------------------------
     Nothing here is forced into a category it doesn't belong in. Five of the
     six are breakfast, which the site has no menu section for at all.
  ------------------------------------------------------------------------ */
  {
    id: "breakfast-croissant",
    src: `${dir}IMG_4594-FB-2.jpg_1.webp`,
    width: 2500,
    height: 3112,
    category: "uncategorized",
    orientation: "portrait",
    quality: "hero-grade",
    alt: "Croissant sandwich with bacon, a fried egg, tomato, avocado and lettuce, beside a glass of orange juice",
    note: "Breakfast. No breakfast section exists in menu.ts. 1.95MB, the largest file in the set.",
  },
  {
    id: "breakfast-veggie-melt",
    src: `${dir}BreakfastVeggieMelt.jpeg`,
    width: 2345,
    height: 2007,
    category: "uncategorized",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Grilled cheese melt cut in half, filled with egg, mushrooms and bell peppers, with an orange slice",
    note: "Breakfast. Close to the menu's Veggie Melt but contains egg, so not the same dish.",
  },
  {
    id: "lumberjack-platter",
    src: `${dir}Lumberjack-FB.jpg_1.webp`,
    width: 2500,
    height: 1875,
    category: "uncategorized",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Breakfast platter of pancakes, tots, bacon, sausage, eggs and toast with coffee and orange juice",
    note: "Breakfast.",
  },
  {
    id: "pancake-trio",
    src: `${dir}Pancake-Trio.jpg_1.webp`,
    width: 2500,
    height: 1365,
    category: "uncategorized",
    orientation: "landscape",
    quality: "hero-grade",
    alt: "Three small pancake stacks on a long plate, topped with chocolate chips, caramelised apple and strawberry",
    note: "Breakfast.",
  },
  {
    id: "dutch-apple-pancakes",
    src: `${dir}DutchApplePancakes.jpeg.webp`,
    width: 2500,
    height: 2340,
    category: "uncategorized",
    orientation: "square",
    quality: "hero-grade",
    alt: "Glazed pancakes dusted with powdered sugar and topped with whipped cream and candied walnuts",
    note: "Breakfast.",
  },
  {
    id: "affogato",
    src: `${dir}Affogado.jpg.webp`,
    width: 772,
    height: 1080,
    category: "uncategorized",
    orientation: "portrait",
    quality: "hero-grade",
    alt: "Espresso being poured over ice cream in a white cup, with coffee beans scattered on the saucer",
    note: "Dessert, not on the menu. Deliberately NOT used for the Beer Float card — it is a different product.",
  },
  {
    id: "wine-pour",
    src: `${dir}Wine+carafe.jpg.webp`,
    width: 2500,
    height: 2500,
    category: "uncategorized",
    orientation: "square",
    quality: "standard",
    alt: "Server pouring white wine from a carafe into a stemless glass against a brick wall",
    note: "Wine service. No wine category exists, and it is not a tap shot.",
  },
];

const BY_ID = new Map(IMAGES.map((image) => [image.id, image]));

export function getImage(id: string): SiteImage | undefined {
  return BY_ID.get(id);
}

/** Every image in a category, best quality first. */
export function imagesIn(category: ImageCategory): SiteImage[] {
  return IMAGES.filter((image) => image.category === category).sort((a, b) =>
    a.quality === b.quality ? 0 : a.quality === "hero-grade" ? -1 : 1,
  );
}

/** The single best image for a category, or undefined if nothing fits. */
export function bestIn(category: ImageCategory): SiteImage | undefined {
  return imagesIn(category)[0];
}

/**
 * Menu items that have a photograph good enough to sit beside the printed
 * menu. Deliberately short: the menu page reads as a counter menu, and a thumb
 * against every line would bury it.
 */
export const MENU_ITEM_IMAGES: Record<string, string> = {
  "burgers-bench-burger": "bench-burger",
  "burgers-golden-rooster": "golden-rooster",
  "burgers-taco-burger": "taco-burger",
  "burgers-the-classic": "classic-burger",
  "burgers-chorizo-diablo": "chorizo-diablo",
  "burgers-fried-chicken-sandwich": "fried-chicken-sandwich",
  "salads-chicken-cobb": "chicken-cobb",
  "sides-truffle-fries": "truffle-fries",
  "sides-tots": "crispy-tots",
  "shakes-salted-caramel-pretzel": "salted-caramel-shake",
};

/**
 * A flat char-toned blur, rather than a per-file base64 placeholder. The
 * photography sits on char panels and cards whose empty state is already char,
 * so one tone covers every slot and costs nothing to generate or ship.
 */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64," +
  "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjUiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjUiIGZpbGw9IiMyMTFhMTQiLz48L3N2Zz4=";
