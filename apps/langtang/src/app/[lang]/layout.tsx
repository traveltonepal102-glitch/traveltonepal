import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { SiteDocument } from "@/components/shared/SiteDocument";
import { offeredLanguages } from "@/features/page-versions/languageVersions";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { isWebsiteLanguage } from "@/lib/languages";
import { SITE_NAME, SITE_URL } from "@/lib/site";

import "../globals.css";

const DESCRIPTIONS: Record<SiteLanguage, string> = {
  en: "The Langtang Valley Trek in 8 days with local guides from the Langtang region: private treks, honest prices.",
  de: "Der Langtang-Tal-Trek in 8 Tagen mit einheimischen Guides aus der Langtang-Region: private Treks, ehrliche Preise.",
};

/** The defaults every page builds on, in the page's language (a page's own title and description replace them). */
export const generateMetadata = async (): Promise<Metadata> => ({
  metadataBase: SITE_URL,
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: DESCRIPTIONS[await currentLanguage()],
});

/**
 * Built ahead: the languages the website offers now (Sites; the main one always). Building every language the code has
 * words for doubled each build's database reads and timed builds out (2026-12-01); a language offered later renders on
 * its first visit, as a trek added after a deploy does.
 */
export const generateStaticParams = async () => (await offeredLanguages()).map((language) => ({ lang: language }));

/**
 * Every page is under `[lang]` (several languages on one website, 2026-11-29): the main language's addresses have no
 * prefix and are rewritten here in next.config.ts, the others are "/de/…". A language the website doesn't offer is a 404.
 */
const RootLayout = async ({ children }: LayoutProps<"/[lang]">) => {
  const language = await lang();
  // A language this app builds but the website doesn't offer (Sites › Also in) has no pages yet.
  if (!isWebsiteLanguage(language) || !(await offeredLanguages()).includes(language)) notFound();
  return <SiteDocument language={language}>{children}</SiteDocument>;
};

export default RootLayout;
