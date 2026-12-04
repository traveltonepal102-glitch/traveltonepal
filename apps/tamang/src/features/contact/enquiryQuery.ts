import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { groupOptions } from "@ttn/site-data/tripMessage";

import { ENQUIRY_QUERY } from "@/features/home/enquiryLink";

/** What the Contact form starts with when a trek page's "Enquire" opened it (empty: the form's own defaults). */
export type EnquiryPrefill = { topic?: string; group?: string; startDate?: string };

/** The group choice that fits this many travellers: 1 → "Just me", 2 → "2 people", 4 → "3–5 people", 12 → "11+ people". */
const groupFor = (travellers: number, language: SiteLanguage) => {
  const [justMe, two, threeToFive, sixToTen, elevenPlus] = groupOptions(language);
  if (travellers <= 1) return justMe;
  if (travellers === 2) return two;
  if (travellers <= 5) return threeToFive;
  return travellers <= 10 ? sixToTen : elevenPlus;
};

/**
 * The Contact form's starting values from the address "Enquire" built (enquiryHref): only a trek the form offers, a
 * whole number of travellers and a real calendar day are taken; anything else typed into the address is ignored.
 */
export const readEnquiryQuery = (query: URLSearchParams, topics: readonly string[], language: SiteLanguage): EnquiryPrefill => {
  const trek = query.get(ENQUIRY_QUERY.trek)?.trim();
  const travellers = Number(query.get(ENQUIRY_QUERY.travellers));
  const date = query.get(ENQUIRY_QUERY.date)?.trim() ?? "";
  const isDay = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(new Date(`${date}T00:00:00Z`).getTime());
  return {
    topic: trek && topics.includes(trek) ? trek : undefined,
    group: Number.isInteger(travellers) && travellers > 0 && travellers <= 99 ? groupFor(travellers, language) : undefined,
    startDate: isDay ? date : undefined,
  };
};
