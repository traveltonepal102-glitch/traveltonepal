import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names it shares with the header are in NAV_WORDS). German addresses the visitor as "Sie". */
export const FOOTER_WORDS = defineWords({
  en: {
    tagline: "Private treks into the Nar Phu valley and over Kang La Pass, planned by a licensed local team in Kathmandu. Your dates, your pace, guides who know the valley's families by name.",
    treks: "Treks",
    planYourTrek: "Plan your trek",
    company: "Company",
    reviews: "Reviews",
    legal: "Legal",
    terms: "Terms",
    privacy: "Privacy",
    impressum: "Impressum",
    cookies: "Cookie settings",
    licence: (number: string) => `Tourism licence ${number}`,
    office: "Our office",
    reachUs: "Reach us",
    follow: "Follow",
  },
  de: {
    tagline: "Private Treks ins Nar-Phu-Tal und über den Kang-La-Pass, geplant von einem lizenzierten einheimischen Team in Kathmandu. Ihre Termine, Ihr Tempo, Guides, die die Familien im Tal beim Namen kennen.",
    treks: "Treks",
    planYourTrek: "Planen Sie Ihren Trek",
    company: "Unternehmen",
    reviews: "Bewertungen",
    legal: "Rechtliches",
    terms: "AGB",
    privacy: "Datenschutz",
    impressum: "Impressum",
    cookies: "Cookie-Einstellungen",
    licence: (number: string) => `Tourismuslizenz ${number}`,
    office: "Unser Büro",
    reachUs: "So erreichen Sie uns",
    follow: "Folgen Sie uns",
  },
});
