export type Partner = {
  id: string;
  name: string;
  /** What they actually supply or do with us — specific beats vague. */
  role: string;
  city: string;
  url?: string;
  /** Path under /public/partners once real logos land. */
  logo?: string;
};

/**
 * PLACEHOLDER — replace with real partners
 * CLIENT: we need the actual names, cities and logo files. Deliberately left
 * generic rather than guessed, so nothing false ships by accident.
 */
export const PARTNERS: Partner[] = [
  { id: "partner-1", name: "CLIENT: bakery name", role: "Buns, baked and delivered daily", city: "North County" },
  { id: "partner-2", name: "CLIENT: butcher name", role: "Fresh-ground beef, never frozen", city: "San Diego County" },
  { id: "partner-3", name: "CLIENT: produce name", role: "Produce from local growers", city: "San Diego County" },
  { id: "partner-4", name: "CLIENT: brewery name", role: "One of 20 rotating taps", city: "Vista" },
  { id: "partner-5", name: "CLIENT: brewery name", role: "One of 20 rotating taps", city: "Escondido" },
  { id: "partner-6", name: "CLIENT: coffee/roaster name", role: "Coffee and cold brew", city: "North County" },
];

export type Giving = {
  id: string;
  title: string;
  body: string;
};

/** CLIENT: confirm each of these — programs, schools and dollar figures. */
export const GIVING: Giving[] = [
  {
    id: "schools",
    title: "School and youth sports",
    body: "Fundraiser nights for North County schools and teams — a share of the register goes straight back to the group that filled the dining room.",
  },
  {
    id: "surfrider",
    title: "Ocean Friendly Restaurant",
    body: "Certified by the Surfrider Foundation: no styrofoam, no plastic bags, reusable tableware for dine-in, and straws only when you ask.",
  },
  {
    id: "neighbors",
    title: "Grand Ave and Main St",
    body: "Cruisin' Grand, Vista Village events, the block-party stuff — we show up because these are our two blocks.",
  },
];
