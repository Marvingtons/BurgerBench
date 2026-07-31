export type DietaryTag = "v" | "spicy" | "gf-option" | "21+";

export const DIETARY_LABELS: Record<DietaryTag, string> = {
  v: "Vegetarian",
  spicy: "Spicy",
  "gf-option": "GF bun available",
  "21+": "21+",
};

export type MenuItem = {
  id: string;
  name: string;
  /** Not every item has one — plain fries and shakes stand on their name. */
  description?: string;
  /** Dollars. Absent when the section prices the items instead (sliders). */
  price?: number;
  /** For dual or open-ended pricing: wings, half-and-half, beer float. */
  priceLabel?: string;
  tags?: DietaryTag[];
  /** Drives the home-page feature cards. */
  featured?: boolean;
  /** Home-card copy, when the menu description isn't the right pitch there. */
  homeBlurb?: string;
  /** Path under /public once real photography lands. */
  image?: string;
};

export type MenuSectionId =
  | "burgers-and-birds"
  | "sliders"
  | "melts"
  | "sides"
  | "salads-and-soup"
  | "kids"
  | "shakes"
  | "floats-and-desserts";

export type MenuSection = {
  id: MenuSectionId;
  title: string;
  /** Rendered under the heading in body italic. */
  note?: string;
  /** Section-level pricing, for sections whose items carry no price. */
  pricing?: string;
  items: MenuItem[];
};

/** Transcribed from the live Burger Bench menu. */
export const MENU_UPDATED = "2026-06-01";
export const MENU_FOOTNOTE = "* Items may contain raw or undercooked ingredients";

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "burgers-and-birds",
    title: "Burgers & Birds",
    note: "Handmade fresh angus patties on brioche buns baked daily in Poway. Ask about grass-fed, gluten-free, Beyond, Impossible, lettuce-wrap, and halal options.",
    items: [
      {
        id: "burgers-the-classic",
        name: "The Classic",
        price: 11.9,
        description:
          "Natural, real American cheese, lettuce, tomato, grilled onions, Bench sauce",
      },
      {
        id: "burgers-chorizo-diablo",
        name: "Chorizo Diablo",
        price: 15.9,
        description:
          "Spicy chorizo, grilled peppers, cream cheese, cheddar, arugula, tomato, jalapeños, house chipotle aioli",
        tags: ["spicy"],
      },
      {
        id: "burgers-bench-burger",
        name: "Bench Burger",
        price: 15.9,
        description:
          "Thick smoked bacon, blue cheese, Monterey Jack, grilled mushrooms & onions, arugula, hickory BBQ sauce",
        featured: true,
      },
      {
        id: "burgers-sunrise",
        name: "Sunrise",
        price: 15.5,
        description:
          "Thick smoked bacon, sunny side up egg, crunchy tots, cheddar cheese, Bench sauce",
      },
      {
        id: "burgers-smokehouse",
        name: "Smokehouse",
        price: 15.5,
        description:
          "Thick smoked bacon, seasoned crunchy onion straws, cheddar, lettuce, tomato, house BBQ-Ranch sauce",
      },
      {
        id: "burgers-swiss-mushroom",
        name: "Swiss Mushroom",
        price: 14.5,
        description: "Grilled mushrooms, Swiss cheese, house garlic aioli",
      },
      {
        id: "burgers-taco-burger",
        name: "Taco Burger",
        price: 14.5,
        description:
          "House-made pico de gallo and cilantro aioli, fresh crunchy tortilla strips, shredded cheese",
        featured: true,
      },
      {
        id: "burgers-black-bean",
        name: "Handmade Black Bean",
        price: 14.5,
        description:
          "House-made vegetarian bean patty, grilled mushrooms & onions, arugula, tomato, Monterey Jack, house sriracha aioli",
        tags: ["v"],
      },
      {
        id: "burgers-california-turkey",
        name: "California Turkey",
        price: 15.5,
        description:
          "All natural turkey patty, thick smoked bacon, local avocado, tomato, lettuce, premium mayonnaise",
      },
      {
        id: "burgers-grilled-chicken-club",
        name: "Grilled Chicken Club",
        price: 15.5,
        description:
          "All natural chicken, thick smoked bacon, lettuce, tomato, premium mayonnaise",
      },
      {
        id: "burgers-fried-chicken-sandwich",
        name: "Fried Chicken Sandwich",
        price: 15.5,
        description: "Thick smoked bacon, lettuce, tomato, house sriracha aioli",
      },
      {
        id: "burgers-golden-rooster",
        name: "Golden Rooster",
        price: 14.9,
        description:
          "Crispy seasoned fried chicken, sweet pickled slaw, sliced green apple, house sriracha aioli",
        featured: true,
      },
      {
        id: "burgers-inferno-fried-chicken",
        name: "Inferno Fried Chicken",
        price: 15.5,
        description:
          "Cajun-style fried chicken, pickled slaw, pickles, house-made comeback sauce",
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "sliders",
    title: "Sliders",
    note: "Mini burgers made to order using fresh ingredients",
    pricing: "Single $5.90 · Three-slider sampler $16.00",
    items: [
      {
        id: "sliders-cheeseburger",
        name: "Cheeseburger",
        description: "Beef patty, cheddar, lettuce, tomato, Bench sauce",
      },
      {
        id: "sliders-bbq",
        name: "BBQ",
        description:
          "Beef patty, thick smoked bacon, cheddar, arugula, tomato, house hickory BBQ sauce",
      },
      {
        id: "sliders-smokehouse",
        name: "Smokehouse",
        description:
          "Beef patty, thick bacon, crunchy onion straws, cheddar, lettuce, tomato, house BBQ-Ranch sauce",
      },
      {
        id: "sliders-swiss-mushroom",
        name: "Swiss Mushroom",
        description: "Beef patty, grilled mushrooms, Swiss cheese, house garlic aioli",
      },
      {
        id: "sliders-fig-jam",
        name: "Fig Jam",
        description: "Beef patty, Monterey Jack, arugula, tomato, house fig jam",
      },
      {
        id: "sliders-grilled-chicken-club",
        name: "Grilled Chicken Club",
        description:
          "All natural chicken breast, thick smoked bacon, lettuce, tomato, premium mayonnaise",
      },
      {
        id: "sliders-fried-chicken",
        name: "Fried Chicken",
        description: "Thick smoked bacon, lettuce, tomato, house sriracha aioli",
      },
      {
        id: "sliders-golden-rooster",
        name: "Golden Rooster",
        description:
          "Our signature fried chicken, sweet pickled slaw, sliced green apple, house sriracha aioli",
      },
      {
        id: "sliders-chorizo",
        name: "Chorizo",
        description:
          "Locally made chorizo patty, cheddar, arugula, tomato, house chipotle aioli",
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "melts",
    title: "Grilled Cheese & Melts",
    note: "Parmesan-crusted sourdough. Add tomato soup to any sandwich +$6.50",
    items: [
      {
        id: "melts-classic-cheese",
        name: "Classic Cheese Melt",
        price: 11.5,
        description: "Three cheeses: cheddar, Monterey Jack, parmesan",
        tags: ["v"],
      },
      {
        id: "melts-patty",
        name: "Patty Melt",
        price: 14.9,
        description:
          "Handmade fresh angus patty, grilled mushrooms, onions, bell peppers, cheddar, Monterey Jack, parmesan",
      },
      {
        id: "melts-veggie",
        name: "Veggie Melt",
        price: 12.9,
        description:
          "Grilled mushrooms, onions, bell peppers, cheddar, Monterey Jack, parmesan",
        tags: ["v"],
      },
      {
        id: "melts-brie-and-fig",
        name: "Brie and Fig Melt",
        price: 13.5,
        description: "Melted brie, sliced green apples, house-made fig jam",
        tags: ["v"],
        featured: true,
      },
      {
        id: "melts-bacon-cheese",
        name: "Bacon Cheese Melt",
        price: 13.5,
        description: "Thick smoked bacon, cheddar, Monterey Jack, parmesan",
      },
      {
        id: "melts-pestomato",
        name: "Pestomato Melt",
        price: 12.9,
        description: "Pesto aioli, sliced tomato, Swiss cheese, parmesan",
        tags: ["v"],
      },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      {
        id: "sides-wings",
        name: "Crispy Chicken Wings",
        priceLabel: "$11.50 five · $16.90 nine",
        description:
          "Signature seasoned crispy wings. Pick two sauces: ranch, BBQ, sweet chili, chipotle aioli, Buffalo, sriracha aioli",
      },
      { id: "sides-fries", name: "Natural Fries", price: 6.5 },
      {
        id: "sides-tots",
        name: "Crispy Tots",
        price: 6.5,
        description: "Crunchy golden nuggets of goodness",
      },
      {
        id: "sides-truffle-fries",
        name: "Truffle Parmesan Fries",
        price: 8.5,
        description: "Hand-tossed in truffle sea-salt, parmesan, fresh parsley",
        featured: true,
      },
      {
        id: "sides-truffle-tots",
        name: "Truffle Parmesan Tots",
        price: 8.5,
        description: "Hand-tossed in truffle sea-salt, parmesan, fresh parsley",
      },
      { id: "sides-sweet-potato-fries", name: "Sweet Potato Fries", price: 8.5 },
      {
        id: "sides-onion-rings",
        name: "Beer-Battered Onion Rings",
        price: 8.5,
        description: "Thin-cut jumbo sweet onions dipped in beer batter",
      },
      {
        id: "sides-mini-corn-dogs",
        name: "Mini Corn Dogs (11)",
        price: 8.5,
        description: "Bite-sized, crispy, and golden",
      },
      {
        id: "sides-half-and-half",
        name: "Half and Half",
        priceLabel: "$9.50+",
        description: "Pick two of our sides",
      },
      {
        id: "sides-chicken-bites",
        name: "Fried Chicken Bites",
        price: 8.5,
        description: "Fresh chicken breast fried in golden batter",
      },
    ],
  },
  {
    id: "salads-and-soup",
    title: "Salads + Soup",
    note: "Dressings made in-house daily",
    items: [
      {
        id: "salads-blackened-caesar",
        name: "Blackened Chicken Caesar",
        price: 15.5,
        description:
          "All-natural chicken breast, shaved parmesan, parmesan toast, house caesar dressing",
      },
      {
        id: "salads-chicken-cobb",
        name: "Grilled Chicken Cobb",
        price: 16.9,
        description:
          "All-natural chicken breast, bacon, egg, blue cheese, tomato, avocado, house ranch dressing",
      },
      {
        id: "salads-arugula-apple",
        name: "Arugula Apple Salad",
        price: 16.5,
        description:
          "Handmade crispy goat cheese, sliced green apple, candied walnuts, feta, house citrus vinaigrette",
        tags: ["v"],
      },
      {
        id: "salads-taco",
        name: "Taco Salad",
        price: 16.5,
        description:
          "All-natural grilled chicken breast, house-made pico de gallo & cilantro aioli, crunchy tortilla strips, shredded cheese",
      },
      {
        id: "salads-western-fried-chicken",
        name: "Western Fried Chicken Salad",
        price: 15.9,
        description:
          "Fried chicken breast, crunchy onion straws, mesquite corn and peppers, shredded cheese, house BBQ ranch",
      },
      {
        id: "salads-tomato-soup",
        name: "House Tomato Soup",
        price: 7.9,
        description: "Garnished with parmesan, served with parmesan toast",
        tags: ["v"],
      },
    ],
  },
  {
    id: "kids",
    title: "Kids",
    note: "Choice of fries, tots, apple, or carrot sticks · Ages 12 & under",
    items: [
      {
        id: "kids-sliders",
        name: "Sliders",
        price: 9.5,
        description: "Natural, real American cheese",
      },
      {
        id: "kids-grilled-cheese",
        name: "Grilled Cheese",
        price: 9.5,
        description: "Natural, real American cheese",
      },
      {
        id: "kids-mini-corn-dogs",
        name: "Mini Corn Dogs",
        price: 9.5,
        description: "Bite-sized, crispy, and golden",
      },
      {
        id: "kids-chicken-bites",
        name: "Chicken Bites",
        price: 9.5,
        description: "Crispy golden nuggets of fresh chicken breast",
      },
    ],
  },
  {
    id: "shakes",
    title: "Milkshakes",
    note: "Hand-mixed with real ice cream",
    items: [
      { id: "shakes-oreo", name: "Oreo", price: 8.9 },
      { id: "shakes-mud-pie", name: "Mud Pie", price: 8.9 },
      {
        id: "shakes-chocolate-pb-banana",
        name: "Chocolate Peanut Butter Banana",
        price: 8.9,
      },
      { id: "shakes-smores", name: "S'mores", price: 8.9 },
      { id: "shakes-strawberry-banana", name: "Strawberry Banana", price: 8.5 },
      {
        id: "shakes-salted-caramel-pretzel",
        name: "Salted Caramel Pretzel",
        price: 8.9,
        featured: true,
      },
      { id: "shakes-vanilla", name: "Vanilla", price: 7.9 },
      { id: "shakes-strawberry", name: "Strawberry", price: 7.9 },
      { id: "shakes-chocolate", name: "Chocolate", price: 7.9 },
    ],
  },
  {
    id: "floats-and-desserts",
    title: "Floats & Desserts",
    items: [
      {
        id: "floats-root-beer",
        name: "Root Beer Float",
        price: 7.9,
        description: "With Stubborn Soda classic root beer",
      },
      {
        id: "floats-beer-float",
        name: "Beer Float",
        priceLabel: "$10.50+",
        description: "Premium vanilla ice cream with your choice of San Diego craft beer",
        homeBlurb: "San Diego craft beer, vanilla ice cream. Yes, really. (21+)",
        tags: ["21+"],
        featured: true,
      },
    ],
  },
];

const ALL_ITEMS = MENU_SECTIONS.flatMap((section) => section.items);

function getItem(id: string): MenuItem {
  const item = ALL_ITEMS.find((entry) => entry.id === id);
  if (!item) throw new Error(`Menu item "${id}" is missing from MENU_SECTIONS`);
  return item;
}

function getSection(id: MenuSectionId): MenuSection {
  const section = MENU_SECTIONS.find((entry) => entry.id === id);
  if (!section) throw new Error(`Menu section "${id}" is missing from MENU_SECTIONS`);
  return section;
}

/**
 * The home-page feature cards: the three featured burgers, plus the Beer Float
 * as the "only here" card. Derived by id so the two pages can never drift.
 */
export const SIGNATURE_ITEMS: MenuItem[] = [
  ...getSection("burgers-and-birds").items.filter((item) => item.featured),
  getItem("floats-beer-float"),
];

/** Only the tags actually in use, so the legend never explains a ghost. */
export const USED_DIETARY_TAGS: DietaryTag[] = (["v", "spicy", "gf-option", "21+"] as const).filter(
  (tag) => ALL_ITEMS.some((item) => item.tags?.includes(tag)),
);

/** Always two decimals — prices sit in a mono column and need to align. */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
