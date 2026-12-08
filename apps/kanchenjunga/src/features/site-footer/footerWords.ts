import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names it shares with the header are in NAV_WORDS). German addresses the visitor as "Sie". */
export const FOOTER_WORDS = defineWords({
  en: {
    tagline: "Private treks to both base camps of Kanchenjunga, led by guides from the Kanchenjunga area.",
    logoLine: "LOCAL TREKKING EXPERTS · NEPAL",
    treks: "Treks",
    company: "Company",
    contact: "Contact",
    reviews: "Reviews",
    legal: "Legal",
    terms: "Booking terms",
    privacy: "Privacy",
    impressum: "Impressum",
    cookies: "Cookie settings",
    licence: (number: string) => `Tourism licence ${number}`,
    follow: "Follow us",
  },
  de: {
    tagline: "Private Treks zu beiden Basislagern des Kanchenjunga, geführt von Guides aus der Kanchenjunga-Region.",
    logoLine: "EINHEIMISCHE TREKKINGEXPERTEN · NEPAL",
    treks: "Treks",
    company: "Unternehmen",
    contact: "Kontakt",
    reviews: "Bewertungen",
    legal: "Rechtliches",
    terms: "AGB",
    privacy: "Datenschutz",
    impressum: "Impressum",
    cookies: "Cookie-Einstellungen",
    licence: (number: string) => `Tourismuslizenz ${number}`,
    follow: "Folgen Sie uns",
  },
});
