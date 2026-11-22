import { ROUTES } from "@/lib/routes";

import type { LegalSlug } from "./types";

/** The box at the end of a page: its words, and whether it offers WhatsApp beside email. */
type LegalQuestion = { heading: string; text: string; hasWhatsApp: boolean };

type LegalMenuItem = {
  slug: LegalSlug;
  path: string;
  /** Its tab under the page's top. */
  label: string;
  /** No search value: Google follows the page's links but doesn't list it, and it stays out of the sitemap. */
  isListed: boolean;
  uncheckedNote: string;
  question?: LegalQuestion;
};

/** The legal pages, in the order of their tabs (design: Terms, Privacy policy, Cookie settings, Impressum). */
export const LEGAL_PAGES: readonly LegalMenuItem[] = [
  {
    slug: "terms",
    path: ROUTES.terms,
    label: "Terms",
    isListed: true,
    uncheckedNote: "Template text. Have these terms checked by a lawyer, including whether EU package travel rules apply to your bookings.",
    question: { heading: "Questions about these terms?", text: "Ask us before you pay a deposit.", hasWhatsApp: true },
  },
  {
    slug: "privacy",
    path: ROUTES.privacy,
    label: "Privacy policy",
    isListed: true,
    uncheckedNote: "Template text. Have this policy checked by a data protection specialist before going live.",
    question: { heading: "Questions about your data?", text: "Write to us and we will answer within 24 hours.", hasWhatsApp: false },
  },
  { slug: "cookies", path: ROUTES.cookies, label: "Cookie settings", isListed: false, uncheckedNote: "Check that the list matches what the website loads." },
  {
    slug: "impressum",
    path: ROUTES.impressum,
    label: "Impressum",
    isListed: false,
    uncheckedNote: "Fill in every bracket with your real company details. The Impressum must be complete before going live.",
    question: { heading: "Questions about our company?", text: "Write to us and we will explain anything that is not clear.", hasWhatsApp: false },
  },
];

export const legalPage = (slug: LegalSlug) => LEGAL_PAGES.find((page) => page.slug === slug) ?? LEGAL_PAGES[0];
