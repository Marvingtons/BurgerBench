import type { Metadata, Viewport } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { LocationProvider } from "@/context/LocationContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CruisinGrandBanner from "@/components/shared/CruisinGrandBanner";
import BurgerPreloader from "@/components/preloader/BurgerPreloader";
import JsonLd from "@/components/shared/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { SITE } from "@/data/locations";

/*
 * Industrial grotesque display, humanist body, mono for prices and tap numbers.
 * Archivo carries a width axis, so one file gives us both the condensed weight
 * the big headlines set in and the expanded weight short labels want.
 */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Burger Bench — Serious burgers. Family table.",
    template: "%s — Burger Bench",
  },
  description:
    "Family-owned burger restaurants in Historic Escondido and Vista Village. Fresh-ground beef, 20 rotating craft taps, and a Food & Wine Top 100 Family-Friendly Restaurant in America.",
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: SITE.url,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#EFE7D8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/*
          Runs before the overlay below is parsed, so a repeat visit never
          flashes it — globals.css hides #bb-preloader on data-preloaded="1".
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              `try{if(sessionStorage.getItem('bb:preloaded')==='1')` +
              `document.documentElement.dataset.preloaded='1'}catch(e){}`,
          }}
        />
        {/* Nothing would ever clear the overlay without JS, so never show it —
            and nothing would ever hand the header its mark back either. */}
        <noscript>
          <style>{`#bb-preloader{display:none}[data-bb-logo]{opacity:1}`}</style>
        </noscript>
        <BurgerPreloader />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-card focus:bg-char focus:px-5 focus:py-3 focus:font-semibold focus:text-butcher"
        >
          Skip to content
        </a>
        <LocationProvider>
          <CruisinGrandBanner />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </LocationProvider>
      </body>
    </html>
  );
}
