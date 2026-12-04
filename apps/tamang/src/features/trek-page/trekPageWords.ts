import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its hero's buttons (to the itinerary and to the price card) and its breadcrumb for Google. */
export const TREK_PAGE_WORDS = defineWords({
  en: { itineraryButton: "See the itinerary", priceButton: "Price per person", home: "Home" },
  de: { itineraryButton: "Zum Reiseverlauf", priceButton: "Preis pro Person", home: "Startseite" },
});
