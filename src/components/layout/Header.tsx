"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import MobileNav from "./MobileNav";
import LocationSwitcher from "./LocationSwitcher";
import OrderButton from "@/components/shared/OrderButton";
import { NAV, LOCATION_AWARE_PATHS } from "./nav";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile panel on navigation.
  useEffect(() => setMenuOpen(false), [pathname]);

  const showSwitcher = LOCATION_AWARE_PATHS.some((path) => pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-50 border-b border-char/10 bg-butcher/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <Link href="/" className="shrink-0 text-char" aria-label="Burger Bench — home">
          <Logo landing />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-2 text-sm font-semibold transition-colors ${
                      active ? "text-char" : "text-griddle hover:text-char"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-sesame"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {showSwitcher && (
          <div className="hidden items-center gap-3 lg:flex">
            <LocationSwitcher />
          </div>
        )}

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <OrderButton className="hidden sm:block" />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="bb-mobile-nav"
            className="rounded-card border-2 border-char p-2 text-char lg:hidden"
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 20 14" className="h-3.5 w-5" aria-hidden="true">
              {menuOpen ? (
                <path d="M2 2l16 10M18 2L2 12" stroke="currentColor" strokeWidth="2.5" fill="none" />
              ) : (
                <path d="M0 1.25h20M0 7h20M0 12.75h20" stroke="currentColor" strokeWidth="2.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {showSwitcher && (
        <div className="border-t border-char/10 px-5 py-2 lg:hidden">
          <LocationSwitcher />
        </div>
      )}

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </header>
  );
}
