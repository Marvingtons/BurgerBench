"use client";

import LocationSwitcher from "@/components/layout/LocationSwitcher";
import TornDivider from "@/components/shared/TornDivider";
import { useLocation } from "@/context/LocationContext";
import { useCruisinGrand } from "@/lib/useCruisinGrand";
import { formatAddress } from "@/data/locations";

/** Location-aware closer: one address, one phone, one button. No guessing. */
export default function OrderCTA() {
  const { location } = useLocation();
  const { isActive, resumesAt } = useCruisinGrand();
  const paused = isActive && location.id === "escondido";

  return (
    <>
      <TornDivider tone="char" edge="top" />
      <section className="grain grain-dark bg-char">
        <div className="mx-auto max-w-6xl px-5 py-16 text-cream-ink sm:py-20">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="display-condensed text-title uppercase text-cream-ink">
                Order ahead — skip the line.
              </h2>
              <p className="mt-3 max-w-md text-lg text-cream-ink/75">
                Pick it up hot at the counter. Kitchen&rsquo;s on{" "}
                {location.hours.toLowerCase()}.
              </p>
              <div className="mt-6">
                <LocationSwitcher
                  tone="dark"
                  variant="panel"
                  label="Choose a location to order from"
                />
              </div>
            </div>

            <div className="w-full max-w-sm rounded-card border border-cream-ink/20 p-6">
              <p className="u-mono text-sesame">Burger Bench {location.name}</p>
              <address className="mt-3 space-y-1 text-sm not-italic text-cream-ink/75">
                <p className="text-base text-cream-ink">{formatAddress(location)}</p>
                <p>
                  <a href={`tel:${location.phoneHref}`} className="hover:text-sesame">
                    {location.phone}
                  </a>
                </p>
                <p className="u-mono text-cream-ink/75">{location.hours}</p>
              </address>

              {paused ? (
                <>
                  <a
                    href={`tel:${location.phoneHref}`}
                    className="btn btn-primary btn-sweep-cream mt-5 w-full px-6 py-3.5"
                  >
                    Call ahead — {location.phone}
                  </a>
                  <p className="mt-3 text-xs leading-relaxed text-cream-ink/75">
                    It&rsquo;s Cruisin&rsquo; Grand night on Grand Ave, so online ordering is
                    paused. Come order at the counter — we&rsquo;re back online at {resumesAt}.
                  </p>
                </>
              ) : (
                <a
                  href={location.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sweep-cream mt-5 w-full px-6 py-3.5"
                >
                  Order {location.name} online
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
