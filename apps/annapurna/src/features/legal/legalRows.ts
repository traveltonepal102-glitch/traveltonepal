import { INTL_LOCALES } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebSitePageRow } from "@ttn/site-data/database.types";
import { fillLegalPlaceholders, legalTable, sectionIds } from "@ttn/site-data/legalText";
import { toPageDates } from "@ttn/site-data/pageDates";
import { splitLegalSections, toLegalTextDoc } from "@ttn/ui/lib/legalText";
import { z } from "zod";

import type { SiteSettings } from "@/features/site-settings/types";
import { MAIN_LANGUAGE, isWebsiteLanguage } from "@/lib/languages";

import { legalPage } from "./legalPages";
import { LEGAL_TEXT_WORDS } from "./legalTextWords";
import type { LegalDoc, LegalSlug } from "./types";

const contentSchema = z
  .object({
    body: z.unknown().optional(),
    lawyerChecked: z.boolean().catch(false),
    lastUpdated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).catch(""),
  })
  .catch({ body: undefined, lawyerChecked: false, lastUpdated: "" });

/** "2026-10-26" → "26. Oktober 2026" ("October 26, 2026"; a calendar day: no time zone to shift it). */
const formatDay = (day: string, language: SiteLanguage) =>
  day ? new Intl.DateTimeFormat(INTL_LOCALES[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`)) : "";

/** The language the row's text is in (the main language's while the page isn't published in the page's language). */
const textLanguageOf = (row: WebSitePageRow): SiteLanguage => (isWebsiteLanguage(row.locale) ? row.locale : MAIN_LANGUAGE);

/** A blank detail shows as a visible gap ("[OFFICE ADDRESS]"), so it is noticed and never invented. */
const orGap = (value: string, gap: string) => value.trim() || `[${gap}]`;

/** What the legal texts' placeholders stand for: {company}, {address}, {email}, {phone}, {registration}… */
const placeholderValues = (settings: SiteSettings): Record<string, string> => ({
  company: settings.legalName ? [settings.legalName, settings.legalForm].filter(Boolean).join(" ") : "[COMPANY LEGAL NAME]",
  address: orGap(settings.officeAddress, "OFFICE ADDRESS"),
  email: orGap(settings.email, "EMAIL"),
  phone: orGap(settings.phoneDisplay, "PHONE"),
  registration: orGap(settings.tourismRegistration, "REGISTRATION NUMBER"),
  licence: orGap(settings.licence, "LICENCE NUMBER"),
  pan: orGap(settings.panNumber, "PAN NUMBER"),
});

/** The registers the company is entered in (in the text's language): only the ones typed in Site settings. */
const companyRegisters = ({ tourismRegistration, licence, panNumber }: SiteSettings, language: SiteLanguage) => {
  const { registers } = LEGAL_TEXT_WORDS[language];
  return [
    [registers.registration, tourismRegistration],
    [registers.licence, licence],
    [registers.pan, panNumber],
  ].filter(([, number]) => number);
};

/** A legal page's web_site_pages row as the page shows it, with the company details from Site settings filled in. */
export const toLegalDoc = (slug: LegalSlug, row: WebSitePageRow, settings: SiteSettings): LegalDoc => {
  const content = contentSchema.parse(row.content ?? {});
  const language = textLanguageOf(row);
  const words = LEGAL_TEXT_WORDS[language];
  const body = fillLegalPlaceholders(toLegalTextDoc(content.body), placeholderValues(settings), {
    registers: legalTable(words.registersHead, companyRegisters(settings, language)),
    // "What we use" on Cookie settings ({cookieTable}): only what this website really uses.
    cookieTable: legalTable(words.cookieHead, words.cookieRows),
  });
  const { lead, sections } = splitLegalSections(body);
  const ids = sectionIds(sections.map((section) => section.heading));
  const title = row.heading.trim();
  const intro = row.intro.trim();
  return {
    slug,
    language,
    title,
    intro,
    seo: { title: row.seo_title.trim() || title, description: row.seo_description.trim() || intro },
    updated: formatDay(content.lastUpdated, language),
    dates: toPageDates(row.published_at, content.lastUpdated || row.updated_at),
    ownerNote: content.lawyerChecked ? undefined : legalPage(slug, language).uncheckedNote,
    lead,
    sections: sections.map((section, index) => ({ ...section, id: ids[index] })),
  };
};
