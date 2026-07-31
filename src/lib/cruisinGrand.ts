/**
 * Cruisin' Grand takes over Grand Ave in Historic Escondido on Friday evenings
 * through the warm months. While it runs, the Escondido kitchen turns off
 * online ordering and works the counter — so the site has to know, on its own,
 * without anybody remembering to flip a switch.
 *
 * All maths happens in America/Los_Angeles regardless of the visitor's clock.
 */

export const CRUISIN_GRAND = {
  timeZone: "America/Los_Angeles",
  /** 5 = Friday (0 = Sunday). */
  weekday: 5,
  startHour: 17,
  endHour: 21,
  /** 1-indexed months, inclusive. CLIENT: confirm the season each year. */
  startMonth: 4, // April
  endMonth: 9, // September
} as const;

type ZonedParts = { year: number; month: number; day: number; hour: number; weekday: number };

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Reads a Date as wall-clock parts in the restaurant's timezone. */
export function getZonedParts(date: Date, timeZone: string = CRUISIN_GRAND.timeZone): ZonedParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    hour12: false,
    weekday: "short",
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  // Intl renders midnight as "24" in some engines; normalise it back to 0.
  const hour = Number(get("hour")) % 24;

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    hour,
    weekday: Math.max(0, WEEKDAYS.indexOf(get("weekday"))),
  };
}

export type CruisinGrandState = {
  /** True only while the event is actually running right now. */
  isActive: boolean;
  /** Local time online ordering comes back, e.g. "9:00pm". */
  resumesAt: string;
};

export function getCruisinGrandState(now: Date = new Date()): CruisinGrandState {
  const { month, hour, weekday } = getZonedParts(now);

  const inSeason = month >= CRUISIN_GRAND.startMonth && month <= CRUISIN_GRAND.endMonth;
  const isEventDay = weekday === CRUISIN_GRAND.weekday;
  const inWindow = hour >= CRUISIN_GRAND.startHour && hour < CRUISIN_GRAND.endHour;

  return {
    isActive: inSeason && isEventDay && inWindow,
    resumesAt: formatHour(CRUISIN_GRAND.endHour),
  };
}

/** Milliseconds until the state could next change — used to schedule a re-check. */
export function msUntilNextCheck(now: Date = new Date()): number {
  const minuteMs = 60_000;
  const elapsedInMinute = now.getTime() % minuteMs;
  return minuteMs - elapsedInMinute;
}

function formatHour(hour24: number): string {
  const suffix = hour24 >= 12 ? "pm" : "am";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:00${suffix}`;
}
