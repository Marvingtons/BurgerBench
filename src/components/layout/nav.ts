export type NavItem = { href: string; label: string };

/** Max six. Everything else lives in the footer. */
export const NAV: NavItem[] = [
  { href: "/menu", label: "Menu" },
  { href: "/beer", label: "Beer" },
  { href: "/locations", label: "Locations" },
  { href: "/group-dining", label: "Group Dining" },
  { href: "/local", label: "Local" },
  { href: "/contact", label: "Contact" },
];

/** Pages where the Escondido/Vista toggle actually changes what you see. */
export const LOCATION_AWARE_PATHS = ["/beer", "/locations", "/contact", "/group-dining"];

export const FOOTER_LINKS: NavItem[] = [
  { href: "/press", label: "Press & Awards" },
  { href: "/jobs", label: "Jobs" },
];
