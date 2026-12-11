import { defineWords } from "@/lib/i18n/words";

/** The booking page's Google title and description (it has no row in Pages), and its breadcrumb in structured data. */
export const BOOKING_SEO_WORDS = defineWords({
  en: {
    title: "Book your Langtang trek",
    breadcrumb: { home: "Home", page: "Book" },
    description:
      "Book the Langtang Valley Trek or another Langtang trek in three steps: pick your start date and group, see the price per person and the 10% deposit, and send your request on WhatsApp or by email.",
  },
  de: {
    title: "Buchen Sie Ihren Langtang-Trek",
    breadcrumb: { home: "Startseite", page: "Buchen" },
    description:
      "Buchen Sie den Langtang Valley Trek oder einen anderen Trek im Langtang in drei Schritten: Startdatum und Gruppe wählen, Preis pro Person und 10 % Anzahlung sehen und Ihre Anfrage per WhatsApp oder E-Mail senden.",
  },
});
