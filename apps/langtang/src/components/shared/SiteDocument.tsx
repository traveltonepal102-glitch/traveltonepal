import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { CONSENT_CHECK_SCRIPT } from "@ttn/site-data/consentCheck";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { NavigationProgress } from "@/components/shared/navigation-progress/NavigationProgress";
import { AnalyticsScripts } from "@/features/analytics/AnalyticsScripts";
import { CookieBanner } from "@/features/consent/components/CookieBanner";
import { SiteFooter } from "@/features/site-footer/SiteFooter";
import { SiteHeader } from "@/features/site-header/SiteHeader";
import { organizationJsonLd } from "@/features/site-settings/organizationJsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

// This website's own fonts (its design system: Bricolage Grotesque for headings, DM Sans for text), served from here (no
// requests to Google), Latin letters only, one variable file each. "optional": a font that is late is simply not swapped
// in, so text never jumps while the page is being read.
const bricolage = localFont({ src: "../../fonts/BricolageGrotesque-Variable.woff2", weight: "700 800", variable: "--font-bricolage", display: "optional" });
const dmSans = localFont({ src: "../../fonts/DMSans-Variable.woff2", weight: "400 700", variable: "--font-dm-sans", display: "optional" });

const SKIP_LINK: Record<SiteLanguage, string> = { en: "Skip to the main content", de: "Zum Hauptinhalt springen" };

type SiteDocumentProps = { language: SiteLanguage; children: ReactNode };

/**
 * The whole document around a page: header, footer, cookie banner and the company's structured data. Shared by the root
 * layout (`app/[lang]/layout.tsx`) and the 404 page for addresses that match no route (`app/global-not-found.tsx`),
 * which Next renders without any layout.
 */
export const SiteDocument = async ({ language, children }: SiteDocumentProps) => {
  const settings = await getSiteSettings();
  return (
    // The consent check marks <html> before React loads; browser extensions add attributes to <body>.
    <html lang={language} className={`${bricolage.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* First in the page, before anything paints: hides the cookie banner for visitors who already chose. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_CHECK_SCRIPT }} />
        <JsonLd data={organizationJsonLd(settings)} />
        <NavigationProgress />
        <a href="#main" className="sr-only rounded-md bg-snow px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">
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
