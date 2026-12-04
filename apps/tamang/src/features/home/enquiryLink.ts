import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { routesOf } from "@/lib/routes";

type EnquiryLink = { trekName: string; travellers: number; startDate: string; language: SiteLanguage };

/** The query keys the Contact form reads to fill itself in (ContactForm, `readEnquiryQuery`). */
export const ENQUIRY_QUERY = { trek: "trek", travellers: "people", date: "date" } as const;

/**
 * "Enquire about your dates" (design: the price card and the phone bar; no booking page, decided 2026-12-04): the
 * Contact page with the trek, the number of travellers and the start date chosen on the trek page, so its form starts
 * filled in, at the form: "/contact?trek=Tamang+Heritage+Trail&people=2&date=2027-04-12#enquiry".
 */
export const enquiryHref = ({ trekName, travellers, startDate, language }: EnquiryLink) => {
  const query = new URLSearchParams({ [ENQUIRY_QUERY.trek]: trekName });
  if (travellers > 0) query.set(ENQUIRY_QUERY.travellers, String(travellers));
  if (startDate) query.set(ENQUIRY_QUERY.date, startDate);
  return `${routesOf(language).contact}?${query}#enquiry`;
};
