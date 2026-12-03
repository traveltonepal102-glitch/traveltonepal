import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its top's buttons, its breadcrumb, the other treks under it and the title of an address with no page. */
export const TREK_PAGE_WORDS = defineWords({
  de: { planButton: "Trek planen", itineraryButton: "Zum Reiseverlauf", home: "Startseite", othersEyebrow: "Mehr entdecken", othersTitle: "Weitere Treks in der Everest-Region", notFound: "Seite nicht gefunden" },
  en: { planButton: "Plan my trek", itineraryButton: "See the itinerary", home: "Home", othersEyebrow: "Discover more", othersTitle: "More treks in the Everest Region", notFound: "Page not found" },
});
