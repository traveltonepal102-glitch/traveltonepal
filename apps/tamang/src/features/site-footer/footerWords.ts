import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names it shares with the header are in NAV_WORDS). */
export const FOOTER_WORDS = defineWords({
  en: {
    tagline: "Villages, homestays and hot springs in Rasuwa, with a local team.",
    theTrek: "The trek",
    itinerary: "Itinerary",
    price: "Price",
    routeMap: "Route map",
    faq: "FAQ",
    guides: "Guides",
    allGuides: "All travel guides",
    company: "Company",
    team: "Our team",
    impressum: "Impressum",
    social: "Find us on",
    legal: "Legal",
    /** "© 2026 Tamang Heritage Trail · Company Pvt. Ltd., Kathmandu" (the company's part only when its name is in Site settings). */
    copyright: (year: number, site: string, company: string) => `© ${year} ${site}${company ? ` · ${company}, Kathmandu` : ""}`,
  },
  de: {
    tagline: "Dörfer, Homestays und heiße Quellen in Rasuwa, mit einem einheimischen Team.",
    theTrek: "Der Trek",
    itinerary: "Reiseverlauf",
    price: "Preis",
    routeMap: "Routenkarte",
    faq: "Häufige Fragen",
    guides: "Reiseratgeber",
    allGuides: "Alle Artikel",
    company: "Unternehmen",
    team: "Unser Team",
    impressum: "Impressum",
    social: "Folgen Sie uns",
    legal: "Rechtliches",
    copyright: (year: number, site: string, company: string) => `© ${year} ${site}${company ? ` · ${company}, Kathmandu` : ""}`,
  },
});
