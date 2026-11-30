import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names it shares with the header are in NAV_WORDS). German addresses the visitor as "Sie". */
export const FOOTER_WORDS = defineWords({
  en: {
    tagline: "Local Mardi Himal specialists. Private treks from Pokhara, planned with you.",
    company: "Company",
    reviews: "Reviews",
    legal: "Legal",
    terms: "Terms",
    privacy: "Privacy policy",
    cookies: "Cookie settings",
    impressum: "Impressum",
    contact: "Contact",
    whatsApp: (number: string) => `WhatsApp: ${number}`,
    email: (address: string) => `Email: ${address}`,
    licence: (number: string) => `Tourism licence ${number}`,
  },
  de: {
    tagline: "Einheimische Mardi-Himal-Spezialisten. Private Treks ab Pokhara, gemeinsam mit Ihnen geplant.",
    company: "Unternehmen",
    reviews: "Bewertungen",
    legal: "Rechtliches",
    terms: "AGB",
    privacy: "Datenschutz",
    cookies: "Cookie-Einstellungen",
    impressum: "Impressum",
    contact: "Kontakt",
    whatsApp: (number: string) => `WhatsApp: ${number}`,
    email: (address: string) => `E-Mail: ${address}`,
    licence: (number: string) => `Tourismuslizenz ${number}`,
  },
});
