import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names it shares with the header are in NAV_WORDS). German addresses the visitor as "Sie". */
export const FOOTER_WORDS = defineWords({
  en: {
    tagline: "Local hands, safe trails, real Langtang.",
    treks: "Treks",
    blogs: "Langtang guides",
    allBlogs: "All travel guides",
    company: "Company",
    team: "Meet our team",
    reviews: "Trek reviews",
    visitUs: "Visit us",
    sister: "A sister company of Travel To Nepal",
    legal: "Legal",
  },
  de: {
    tagline: "Einheimisches Team, sichere Wege, echtes Langtang.",
    treks: "Treks",
    blogs: "Langtang-Ratgeber",
    allBlogs: "Alle Reiseratgeber",
    company: "Unternehmen",
    team: "Unser Team",
    reviews: "Trek-Bewertungen",
    visitUs: "Besuchen Sie uns",
    sister: "Ein Schwesterunternehmen von Travel To Nepal",
    legal: "Rechtliches",
  },
});
