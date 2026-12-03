import type { SiteLanguage } from "@ttn/config/siteLanguage";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { AnalyticsScripts } from "@/features/analytics/AnalyticsScripts";
import { CookieBanner } from "@/features/consent/components/CookieBanner";
import { SiteFooter } from "@/features/site-footer/SiteFooter";
import { SiteHeader } from "@/features/site-header/SiteHeader";
import { organizationJsonLd } from "@/features/site-settings/organizationJsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

// This website's own fonts, served from here (no requests to Google) and cut down to Latin letters: Mukta's Devanagari alone was 400 KB.
// Three files in all (Fraunces variable, Mukta regular and semibold): every preloaded font competes with the first photo on a phone.
// "optional": a font that is late is simply not swapped in, so text never jumps while the page is being read (it was 0.3 of layout shift).
const fraunces = localFont({ src: "../../fonts/FrauncesSoft-Variable.woff2", weight: "100 900", variable: "--font-fraunces", display: "optional" });
const mukta = localFont({
  src: [
    { path: "../../fonts/Mukta-Regular.woff2", weight: "400" },
    { path: "../../fonts/Mukta-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-mukta",
  display: "optional",
});

const SKIP_LINK: Record<SiteLanguage, string> = { en: "Skip to the main content", de: "Zum Hauptinhalt springen" };

type SiteDocumentProps = { language: SiteLanguage; children: ReactNode };

/**
 * The whole document around a page: header, footer, cookie banner and the company's structured data. Shared by the root
 * layout (`app/[lang]/layout.tsx`) and the 404 page for addresses that match no route (`app/global-not-found.tsx`),
 * which Next renders without any layout.
 */
export const SiteDocument = async ({ language, children }: SiteDocumentProps) => {
  const settings = await getSiteSettings(language);
  return (
    <html lang={language} className={`${fraunces.variable} ${mukta.variable}`}>
      {/* Browser extensions add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <JsonLd data={organizationJsonLd(settings)} />
        <a href="#main" className="sr-only rounded-[10px] bg-snow px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">
          {SKIP_LINK[language]}
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        {/* Asks on the first visit: Google Tag Manager loads only after "Analytics" is allowed. */}
        <CookieBanner />
        <AnalyticsScripts />
      </body>
    </html>
  );
};
