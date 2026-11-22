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

// This website's own fonts (the brand guide's Mukta for text, the logo's soft Fraunces for the page's h1), served from
// here (no requests to Google) and cut down to Latin letters. Four small files: Mukta bold carries the design's
// headings, labels and buttons, so it isn't left to the browser's fake bold. "optional": a font that is late is simply
// not swapped in, so text never jumps while it is read.
const mukta = localFont({
  src: [
    { path: "../fonts/Mukta-Regular.woff2", weight: "400" },
    { path: "../fonts/Mukta-SemiBold.woff2", weight: "600" },
    { path: "../fonts/Mukta-Bold.woff2", weight: "700" },
  ],
  variable: "--font-mukta",
  display: "optional",
});

// One variable file (weights 600–700, the "soft" letters of the logo), for the h1 only.
const fraunces = localFont({
  src: [{ path: "../fonts/Fraunces-Soft-Latin.woff2", weight: "600 700" }],
  variable: "--font-fraunces",
  display: "optional",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: "Private Mardi Himal treks from Pokhara with a licensed local team.",
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`${mukta.variable} ${fraunces.variable}`}>
      {/* Browser extensions add attributes to <body> before React loads. */}
      <body suppressHydrationWarning>
        <JsonLd data={organizationJsonLd(settings)} />
        <a href="#main" className="sr-only rounded-full bg-snow px-4 py-2 font-bold text-night focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">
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
