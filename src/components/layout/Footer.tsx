import Link from "next/link";
import Logo from "./Logo";
import TornDivider from "@/components/shared/TornDivider";
import { LOCATION_LIST, SITE, formatAddress } from "@/data/locations";
import { PRESS } from "@/data/press";
import { NAV, FOOTER_LINKS } from "./nav";

export default function Footer() {
  return (
    <footer className="mt-auto bg-butcher">
      <TornDivider tone="char" edge="top" />
      <div className="grain grain-dark bg-char text-butcher">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid gap-10 md:grid-cols-[1.1fr_1fr_1fr]">
            <div>
              <Link
                href="/"
                className="inline-block text-cream-ink"
                aria-label="Burger Bench — home"
              >
                <Logo />
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-butcher/70">
                Family-owned, two blocks of North County, twenty taps and a griddle that
                doesn&rsquo;t stop. {SITE.tagline}
              </p>
              <ul className="mt-5 flex gap-4">
                <li>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-utility text-xs uppercase tracking-[0.14em] text-butcher/70 hover:text-sesame"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-utility text-xs uppercase tracking-[0.14em] text-butcher/70 hover:text-sesame"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>

            {/* NAP data, both locations, plain and crawlable. */}
            {LOCATION_LIST.map((loc) => (
              <div key={loc.id}>
                <h2 className="font-display text-xl font-extrabold text-butcher">{loc.name}</h2>
                <address className="mt-3 space-y-1 text-sm not-italic text-butcher/70">
                  <p>{formatAddress(loc)}</p>
                  <p>
                    <a href={`tel:${loc.phoneHref}`} className="hover:text-sesame">
                      {loc.phone}
                    </a>
                  </p>
                  <p className="font-utility text-xs text-butcher/60">{loc.hours}</p>
                </address>
                <a
                  href={loc.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-card bg-sesame px-4 py-2 text-sm font-semibold text-char hover:bg-sesame/85"
                >
                  Order {loc.name}
                </a>
              </div>
            ))}
          </div>

          <nav aria-label="Footer" className="mt-12 border-t border-butcher/15 pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[...NAV, ...FOOTER_LINKS].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-butcher/70 transition-colors hover:text-sesame"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-utility text-[0.65rem] uppercase tracking-[0.14em] text-butcher/70">
            {PRESS.map((item) => (
              <li key={item.id}>
                {item.outlet} · {item.award}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-utility text-xs text-butcher/70">
            © {new Date().getFullYear()} {SITE.name}. Escondido &amp; Vista, California.
          </p>
        </div>
      </div>
    </footer>
  );
}
