import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/shared/JsonLd";
import { AnalyticsScripts } from "@/features/analytics/AnalyticsScripts";
import { CookieBanner } from "@/features/consent/components/CookieBanner";
import { SiteFooter } from "@/features/site-footer/SiteFooter";
import { SiteHeader } from "@/features/site-header/SiteHeader";
import { organizationJsonLd } from "@/features/site-settings/organizationJsonLd";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

// This website's own fonts (its design system: Bricolage Grotesque for headings, DM Sans for text), served from here (no
// requests to Google), Latin letters only, one variable file each. "optional": a font that is late is simply not swapped
// in, so text never jumps while the page is being read.
const bricolage = localFont({ src: "../fonts/BricolageGrotesque-Variable.woff2", weight: "700 800", variable: "--font-bricolage", display: "optional" });
const dmSans = localFont({ src: "../fonts/DMSans-Variable.woff2", weight: "400 700", variable: "--font-dm-sans", display: "optional" });

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: "The Langtang Valley Trek in 8 days with local guides from the Langtang region: private treks, honest prices.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`${bricolage.variable} ${dmSans.variable}`}>
      {/* Browser extensions add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <JsonLd data={organizationJsonLd(settings)} />
        <a href="#main" className="sr-only rounded-md bg-snow px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">
          Skip to the main content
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

export default RootLayout;
