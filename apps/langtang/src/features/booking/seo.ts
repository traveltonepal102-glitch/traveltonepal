import type { Metadata } from "next";

import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { defineWords } from "@/lib/i18n/words";
import { pageMetadata } from "@/lib/pageMetadata";
import { routesOf } from "@/lib/routes";

/** The booking page's Google title and description (it has no row in Pages). */
export const BOOKING_SEO_WORDS = defineWords({
  en: {
    title: "Book your Langtang trek",
    description:
      "Book the Langtang Valley Trek or another Langtang trek in three steps: pick your start date and group, see the price per person and the 20% deposit, and send your request on WhatsApp or by email.",
  },
  de: {
    title: "Buchen Sie Ihren Langtang-Trek",
    description:
      "Buchen Sie den Langtang Valley Trek oder einen anderen Trek im Langtang in drei Schritten: Startdatum und Gruppe wählen, Preis pro Person und 20 % Anzahlung sehen und Ihre Anfrage per WhatsApp oder E-Mail senden.",
  },
});

/** The booking page's Google result and share tags in the page's language: the website's own share picture. */
export const bookingMetadata = async (): Promise<Metadata> => {
  const language = await currentLanguage();
  const [{ shareImageBase }, { seo }] = await Promise.all([getSiteSettings(), getHomeData()]);
  const { title, description } = BOOKING_SEO_WORDS[language];
  return pageMetadata({ path: routesOf(language).book, title, description, shareImageBase, isLive: seo.isLive });
};
