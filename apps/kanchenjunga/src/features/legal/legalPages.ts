import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { TrailIconName } from "@/components/ui/TrailIcon";
import { defineWords } from "@/lib/i18n/words";
import { MAIN_LANGUAGE } from "@/lib/languages";
import { routesOf } from "@/lib/routes";

import type { LegalSlug } from "./types";

type LegalMenuItem = {
  slug: LegalSlug;
  path: string;
  label: string;
  icon: TrailIconName;
  /** No search value: Google follows the page's links but doesn't list it, and it stays out of the sitemap. */
  isListed: boolean;
  uncheckedNote: string;
};

const ORDER: readonly LegalSlug[] = ["terms", "privacy", "cookies", "impressum"];

const ICONS: Record<LegalSlug, TrailIconName> = { terms: "doc", privacy: "lock", impressum: "shield", cookies: "tag" };

const LISTED: Record<LegalSlug, boolean> = { terms: true, privacy: true, impressum: false, cookies: false };

const MENU_WORDS = defineWords<Record<LegalSlug, { label: string; uncheckedNote: string }>>({
  en: {
    terms: { label: "Booking terms", uncheckedNote: "Template text. Have these terms checked by a lawyer, including whether EU package travel rules apply to your bookings." },
    privacy: { label: "Privacy", uncheckedNote: "Template text. Have this policy checked by a data protection specialist before going live." },
    impressum: { label: "Impressum", uncheckedNote: "Fill in every bracket with your real company details. The Impressum must be complete before going live." },
    cookies: { label: "Cookie settings", uncheckedNote: "Check that the list matches what the website loads." },
  },
  de: {
    terms: { label: "AGB", uncheckedNote: "Mustertext. Lassen Sie diese AGB von einem Anwalt prüfen, auch ob das EU-Pauschalreiserecht für Ihre Buchungen gilt." },
    privacy: { label: "Datenschutz", uncheckedNote: "Mustertext. Lassen Sie diese Datenschutzerklärung vor dem Start der Website von einer Fachperson für Datenschutz prüfen." },
    impressum: { label: "Impressum", uncheckedNote: "Ersetzen Sie jede eckige Klammer durch Ihre echten Firmendaten. Das Impressum muss vor dem Start der Website vollständig sein." },
    cookies: { label: "Cookie-Einstellungen", uncheckedNote: "Prüfen Sie, ob die Liste mit dem übereinstimmt, was die Website lädt." },
  },
});

/** The legal pages in `language`, at that language's addresses ("/de/agb"), in menu order. */
export const legalPagesIn = (language: SiteLanguage): readonly LegalMenuItem[] => {
  const routes = routesOf(language);
  return ORDER.map((slug) => ({ slug, path: routes[slug], icon: ICONS[slug], isListed: LISTED[slug], ...MENU_WORDS[language][slug] }));
};

/** The main language's legal pages (the sitemap reads their slugs and isListed). */
export const LEGAL_PAGES = legalPagesIn(MAIN_LANGUAGE);

export const legalPage = (slug: LegalSlug, language: SiteLanguage = MAIN_LANGUAGE) => {
  const pages = legalPagesIn(language);
  return pages.find((page) => page.slug === slug) ?? pages[0];
};

/** "01", "02"…: a section's number as the page and its contents list write it. */
export const sectionNumber = (index: number) => String(index + 1).padStart(2, "0");
