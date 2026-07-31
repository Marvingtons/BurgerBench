export type LocationId = "escondido" | "vista";

export type Location = {
  id: LocationId;
  /** Short label used in toggles and buttons. */
  name: string;
  /** Full name used in headings and schema. */
  fullName: string;
  neighborhood: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  /** E.164 for tel: links. */
  phoneHref: string;
  orderUrl: string;
  hours: string;
  /** 0 = Sunday. Same every day at both locations today, but kept per-day. */
  openingHours: { days: string[]; opens: string; closes: string }[];
  geo: { lat: number; lng: number };
  parking: string;
  mapsUrl: string;
};

export const LOCATIONS: Record<LocationId, Location> = {
  escondido: {
    id: "escondido",
    name: "Escondido",
    fullName: "Burger Bench — Historic Escondido",
    neighborhood: "Historic Downtown Escondido",
    street: "237 E Grand Ave",
    city: "Escondido",
    state: "CA",
    zip: "92025",
    phone: "(760) 294-2001",
    phoneHref: "+17602942001",
    orderUrl: "https://burgerbenchescondido.square.site/",
    hours: "Daily 11:30am–9:00pm",
    openingHours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:30",
        closes: "21:00",
      },
    ],
    // CLIENT: verify exact pin — these are block-level approximations.
    geo: { lat: 33.1192, lng: -117.0805 },
    // CLIENT: confirm parking details.
    parking: "Free street parking on Grand Ave plus the public lots a block off Grand.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=237+E+Grand+Ave+Escondido+CA+92025",
  },
  vista: {
    id: "vista",
    name: "Vista",
    fullName: "Burger Bench — Vista Village",
    neighborhood: "Vista Village",
    street: "230 Main St",
    city: "Vista",
    state: "CA",
    zip: "92084",
    phone: "(760) 295-0936",
    phoneHref: "+17602950936",
    orderUrl: "https://burgerbenchvista.square.site/",
    hours: "Daily 11:30am–9:00pm",
    openingHours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:30",
        closes: "21:00",
      },
    ],
    // CLIENT: verify exact pin — these are block-level approximations.
    geo: { lat: 33.1998, lng: -117.2425 },
    // CLIENT: confirm parking details.
    parking: "Street parking on Main St and the Vista Village public structure.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=230+Main+St+Vista+CA+92084",
  },
};

export const LOCATION_IDS: LocationId[] = ["escondido", "vista"];
export const LOCATION_LIST: Location[] = LOCATION_IDS.map((id) => LOCATIONS[id]);

export function getLocation(id: LocationId): Location {
  return LOCATIONS[id];
}

export function isLocationId(value: unknown): value is LocationId {
  return value === "escondido" || value === "vista";
}

/** "237 E Grand Ave, Escondido, CA 92025" */
export function formatAddress(location: Location): string {
  return `${location.street}, ${location.city}, ${location.state} ${location.zip}`;
}

export const SITE = {
  name: "Burger Bench",
  url: "https://burgerbench.com", // CLIENT: confirm production domain.
  tagline: "Serious burgers. Family table.",
  email: "hello@burgerbench.com", // CLIENT: confirm public contact address.
  social: {
    instagram: "https://www.instagram.com/burgerbench/", // CLIENT: confirm handles.
    facebook: "https://www.facebook.com/burgerbench/",
  },
} as const;
