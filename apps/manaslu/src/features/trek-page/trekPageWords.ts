import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its top (label and buttons), its breadcrumb and the other treks under it. German says "Sie". */
export const TREK_PAGE_WORDS = defineWords({
  en: { topLabel: "Top of the page", planButton: "Plan my trek", itineraryButton: "See the itinerary", home: "Home", othersEyebrow: "More treks", othersTitle: "Other treks we guide" },
  de: { topLabel: "Seitenanfang", planButton: "Trek planen", itineraryButton: "Zum Reiseverlauf", home: "Startseite", othersEyebrow: "Weitere Treks", othersTitle: "Weitere Treks, die wir führen" },
});
