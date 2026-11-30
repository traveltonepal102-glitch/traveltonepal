import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its top's buttons, its breadcrumb and the other treks under it. German says "Sie". */
export const TREK_PAGE_WORDS = defineWords({
  en: { planButton: "Plan my trek", itineraryButton: "See the itinerary", home: "Home", othersEyebrow: "More treks", othersTitle: "Other treks we guide" },
  de: { planButton: "Trek planen", itineraryButton: "Zum Reiseverlauf", home: "Startseite", othersEyebrow: "Weitere Treks", othersTitle: "Weitere Treks, die wir führen" },
});
