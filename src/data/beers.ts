import type { LocationId } from "./locations";

export type Tap = {
  /** Position on the board, 1–20. Rendered big, in the utility face. */
  number: number;
  brewery: string;
  beer: string;
  style: string;
  /** Percent, e.g. 6.8 */
  abv: number;
  /** Where the brewery is from. The whole point of a North County tap list. */
  origin: string;
  /** On since the last changeover. Earns a chip on the board. */
  justTapped?: boolean;
};

export type TapBoard = {
  location: LocationId;
  /** ISO date — shown as "last updated" so nobody trusts a stale board. */
  updatedAt: string;
  taps: Tap[];
};

/**
 * PLACEHOLDER — replace with real tap lists
 * CLIENT: send current tap lists, or approve an Untappd for Business embed.
 *
 * Reads go through getTaps() so this whole module can be swapped for an
 * Untappd feed or a KV-backed admin without touching a single component.
 */
const BOARDS: Record<LocationId, TapBoard> = {
  escondido: {
    location: "escondido",
    updatedAt: "2026-07-20",
    taps: [
      { number: 1, brewery: "Stone Brewing", beer: "Delicious IPA", style: "IPA", abv: 7.7, origin: "Escondido" },
      { number: 2, brewery: "Plan 9 Alehouse", beer: "Hazy Session", style: "Hazy Pale Ale", abv: 5.2, origin: "Escondido", justTapped: true },
      { number: 3, brewery: "Offbeat Brewing", beer: "Sherlock's Sour", style: "Berliner Weisse", abv: 4.6, origin: "Escondido" },
      { number: 4, brewery: "Burgeon Beer Co.", beer: "Elevated Ways", style: "West Coast IPA", abv: 6.8, origin: "Carlsbad" },
      { number: 5, brewery: "Belching Beaver", beer: "Peanut Butter Milk Stout", style: "Milk Stout", abv: 5.3, origin: "Vista", justTapped: true },
    ],
  },
  vista: {
    location: "vista",
    updatedAt: "2026-07-20",
    taps: [
      { number: 1, brewery: "Belching Beaver", beer: "Hazy Beaver", style: "Hazy IPA", abv: 6.5, origin: "Vista" },
      { number: 2, brewery: "Mother Earth Brew Co.", beer: "Cali Creamin'", style: "Vanilla Cream Ale", abv: 5.0, origin: "Vista", justTapped: true },
      { number: 3, brewery: "Barrel Harbor Brewing", beer: "Nectar of the Gods", style: "Blonde Ale", abv: 5.4, origin: "Vista" },
      { number: 4, brewery: "Iron Fist Brewing", beer: "Nelson The Impaler", style: "Pale Ale", abv: 5.5, origin: "Vista" },
      { number: 5, brewery: "Latitude 33", beer: "Blood Orange Wheat", style: "Wheat Ale", abv: 5.0, origin: "Vista", justTapped: true },
    ],
  },
};

export const TAP_COUNT = 20;

export function getTaps(location: LocationId): TapBoard {
  return BOARDS[location];
}

/** Small sample for the home-page teaser ticker. */
export function getTeaserTaps(location: LocationId, count = 5): Tap[] {
  return getTaps(location).taps.slice(0, count);
}
