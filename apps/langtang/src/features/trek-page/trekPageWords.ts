import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its top's buttons and its breadcrumb for Google. German addresses the visitor as "Sie". */
export const TREK_PAGE_WORDS = defineWords({
  en: { itineraryButton: "See the itinerary", mapButton: "Route map", home: "Home", treks: "Langtang treks" },
  de: { itineraryButton: "Zum Reiseverlauf", mapButton: "Routenkarte", home: "Startseite", treks: "Langtang-Treks" },
});
