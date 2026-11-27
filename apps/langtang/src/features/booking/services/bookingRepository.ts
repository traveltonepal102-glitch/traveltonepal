import "server-only";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { getTrekPage } from "@/features/trek-page/services/trekPageRepository";

import { toBookingTrek } from "../bookingRows";
import type { BookingTrek } from "../types";

export type BookingPageData = {
  /** The website's treks with a page, the main one first. */
  treks: BookingTrek[];
  hasWhatsApp: boolean;
  hasEmail: boolean;
  /** Who replies (the About page's founder), or "" to say "we". */
  founderName: string;
};

/** What the booking page offers, from the cached reads of the home page and each trek page. Throws on a database error. */
export const getBookingPage = async (): Promise<BookingPageData> => {
  const [home, settings] = await Promise.all([getHomeData(), getSiteSettings()]);
  const others = await Promise.all(home.otherTreks.filter((card) => card.hasPage).map((card) => getTrekPage(card.slug)));
  const treks = [
    ...(home.trek && home.trekCard ? [toBookingTrek(home.trekCard, home.trek)] : []),
    ...others.flatMap((page) => (page ? [toBookingTrek(page.card, page.trek)] : [])),
  ];
  return {
    treks,
    hasWhatsApp: Boolean(settings.phoneDisplay),
    hasEmail: Boolean(settings.email),
    founderName: home.company.founder?.name.split(" ")[0] ?? "",
  };
};
