import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { pageMetadata } from "@/lib/pageMetadata";
import { ROUTES } from "@/lib/routes";

export const BOOKING_TITLE = "Book your Langtang trek";
export const BOOKING_DESCRIPTION =
  "Book the Langtang Valley Trek or another Langtang trek in three steps: pick your start date and group, see the price per person and the 20% deposit, and send your request on WhatsApp or by email.";

/** The booking page's Google result and share tags: the website's own share picture. */
export const bookingMetadata = async (): Promise<Metadata> => {
  const [{ shareImageBase }, { seo }] = await Promise.all([getSiteSettings(), getHomeData()]);
  return pageMetadata({ path: ROUTES.book, title: BOOKING_TITLE, description: BOOKING_DESCRIPTION, shareImageBase, isLive: seo.isLive });
};
