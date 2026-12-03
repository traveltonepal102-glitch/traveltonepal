import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { routesOf } from "@/lib/routes";

type BookingLink = { trekSlug: string; groupIndex: number; startDate: string; language: SiteLanguage };

/**
 * The booking page in the page's language with the trek, the group size (its place in the trek's price list) and the
 * start date chosen on the trek page, so its first step starts there: "/book?trek=langtang-valley-trek&group=1&date=2027-04-12".
 */
export const bookingHref = ({ trekSlug, groupIndex, startDate, language }: BookingLink) => {
  const query = new URLSearchParams({ trek: trekSlug, group: String(groupIndex) });
  if (startDate) query.set("date", startDate);
  return `${routesOf(language).book}?${query}`;
};
