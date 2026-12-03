import type { Metadata } from "next";

import { SiteDocument } from "@/components/shared/SiteDocument";
import { NotFoundPage } from "@/features/not-found/components/NotFoundPage";
import { MAIN_LANGUAGE } from "@/lib/languages";
import { SITE_NAME, SITE_URL } from "@/lib/site";

import "./globals.css";

/**
 * An address that matches no route at all (e.g. "/a/b/c"), in German, the main language. The root layout is under
 * `[lang]`, so Next renders this page without it (`experimental.globalNotFound`); a page that calls notFound() shows
 * `[lang]/not-found.tsx` instead.
 */
export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: `Seite nicht gefunden · ${SITE_NAME}`,
  description: "Private Treks in der Everest-Region mit einem einheimischen, lizenzierten Team.",
  robots: { index: false, follow: true },
};

const GlobalNotFound = () => (
  <SiteDocument language={MAIN_LANGUAGE}>
    <NotFoundPage />
  </SiteDocument>
);

export default GlobalNotFound;
