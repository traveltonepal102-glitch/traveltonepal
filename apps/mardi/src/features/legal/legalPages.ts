import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { defineWords } from "@/lib/i18n/words";
import { MAIN_LANGUAGE } from "@/lib/languages";
import { routesOf } from "@/lib/routes";

import type { LegalSlug } from "./types";

/** The box at the end of a page: its words, and whether it offers WhatsApp beside email. */
type LegalQuestion = { heading: string; text: string; hasWhatsApp: boolean };

type LegalPageWords = {
  /** Its tab under the page's top. */
  label: string;
  uncheckedNote: string;
  question?: Omit<LegalQuestion, "hasWhatsApp">;
};

type LegalMenuItem = Omit<LegalPageWords, "question"> & {
  slug: LegalSlug;
  path: string;
  /** No search value: Google follows the page's links but doesn't list it, and it stays out of the sitemap. */
  isListed: boolean;
  question?: LegalQuestion;
};

/** The legal pages, in the order of their tabs (design: Terms, Privacy policy, Cookie settings, Impressum). */
const ORDER: readonly LegalSlug[] = ["terms", "privacy", "cookies", "impressum"];

const LISTED: Record<LegalSlug, boolean> = { terms: true, privacy: true, cookies: false, impressum: false };

/** Only the terms' question offers WhatsApp (asked before a deposit is paid); the others are answered by email. */
const HAS_WHATSAPP: Record<LegalSlug, boolean> = { terms: true, privacy: false, cookies: false, impressum: false };

/** Each page's tab, its note for the owner and its question box. German addresses the visitor as "Sie". */
const PAGE_WORDS = defineWords<Record<LegalSlug, LegalPageWords>>({
  en: {
    terms: {
      label: "Terms",
      uncheckedNote: "Template text. Have these terms checked by a lawyer, including whether EU package travel rules apply to your bookings.",
      question: { heading: "Questions about these terms?", text: "Ask us before you pay a deposit." },
    },
    privacy: {
      label: "Privacy policy",
      uncheckedNote: "Template text. Have this policy checked by a data protection specialist before going live.",
      question: { heading: "Questions about your data?", text: "Write to us and we will answer within 24 hours." },
    },
    cookies: { label: "Cookie settings", uncheckedNote: "Check that the list matches what the website loads." },
    impressum: {
      label: "Impressum",
      uncheckedNote: "Fill in every bracket with your real company details. The Impressum must be complete before going live.",
      question: { heading: "Questions about our company?", text: "Write to us and we will explain anything that is not clear." },
    },
  },
  de: {
    terms: {
      label: "AGB",
      uncheckedNote: "Mustertext. Lassen Sie diese AGB von einem Anwalt prüfen, auch ob das EU-Pauschalreiserecht für Ihre Buchungen gilt.",
      question: { heading: "Fragen zu diesen AGB?", text: "Fragen Sie uns, bevor Sie eine Anzahlung leisten." },
    },
    privacy: {
      label: "Datenschutz",
      uncheckedNote: "Mustertext. Lassen Sie diese Datenschutzerklärung vor dem Start der Website von einer Fachperson für Datenschutz prüfen.",
      question: { heading: "Fragen zu Ihren Daten?", text: "Schreiben Sie uns, wir antworten innerhalb von 24 Stunden." },
    },
    cookies: { label: "Cookie-Einstellungen", uncheckedNote: "Prüfen Sie, ob die Liste mit dem übereinstimmt, was die Website lädt." },
    impressum: {
      label: "Impressum",
      uncheckedNote: "Ersetzen Sie jede eckige Klammer durch Ihre echten Firmendaten. Das Impressum muss vor dem Start der Website vollständig sein.",
      question: { heading: "Fragen zu unserem Unternehmen?", text: "Schreiben Sie uns, und wir erklären Ihnen alles, was unklar ist." },
    },
  },
});

/** The legal pages in `language`, at that language's addresses ("/de/agb"), in the order of their tabs. */
export const legalPagesIn = (language: SiteLanguage): readonly LegalMenuItem[] => {
  const routes = routesOf(language);
  return ORDER.map((slug) => {
    const { question, ...words } = PAGE_WORDS[language][slug];
    return { slug, path: routes[slug], isListed: LISTED[slug], ...words, question: question && { ...question, hasWhatsApp: HAS_WHATSAPP[slug] } };
  });
};

/** The main language's legal pages (the sitemap reads their slugs and isListed). */
export const LEGAL_PAGES = legalPagesIn(MAIN_LANGUAGE);

export const legalPage = (slug: LegalSlug, language: SiteLanguage = MAIN_LANGUAGE) => {
  const pages = legalPagesIn(language);
  return pages.find((page) => page.slug === slug) ?? pages[0];
};
