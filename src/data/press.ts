export type PressItem = {
  id: string;
  outlet: string;
  /** Short line for the award strip. */
  award: string;
  year: string;
  /** Longer pull-quote or context for the /press page. */
  detail: string;
  url?: string;
};

export const PRESS: PressItem[] = [
  {
    id: "food-and-wine-top-100",
    outlet: "Food & Wine × Yelp",
    award: "Top 100 Family-Friendly Restaurants in America",
    year: "2025",
    detail:
      "The only San Diego restaurant on the list — one of a hundred places in the country singled out for feeding families well.",
    // CLIENT: add the article URL.
  },
  {
    id: "yelp",
    outlet: "Yelp",
    award: "Community favorite, both locations",
    year: "Ongoing",
    detail: "Thousands of reviews across Escondido and Vista. CLIENT: confirm current rating and count.",
  },
  {
    id: "tripadvisor",
    outlet: "TripAdvisor",
    award: "Traveler-rated favorite",
    year: "Ongoing",
    detail: "CLIENT: confirm badge name and year.",
  },
  {
    id: "nextdoor",
    outlet: "Nextdoor",
    award: "Neighborhood Favorite",
    year: "2024",
    detail: "Voted by the people who actually live down the street.",
  },
  {
    id: "surfrider",
    outlet: "Surfrider Foundation",
    award: "Ocean Friendly Restaurant",
    year: "Certified",
    detail:
      "Certified for cutting single-use plastic, keeping styrofoam out of the kitchen and recycling properly — because North County drains to the Pacific.",
    url: "https://www.surfrider.org/programs/ocean-friendly-restaurants",
  },
];

/** The one badge that earns a place in the hero. */
export const HERO_AWARD = PRESS[0];
