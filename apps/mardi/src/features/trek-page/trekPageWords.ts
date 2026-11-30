import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its top's buttons and its breadcrumb. German says "Sie". */
export const TREK_PAGE_WORDS = defineWords({
  en: {
    planButton: "Plan my trek",
    daysButton: (days: number) => `See the ${days} days`,
    itineraryButton: "See the itinerary",
    home: "Home",
  },
  de: {
    planButton: "Trek planen",
    daysButton: (days: number) => `Die ${days} Tage ansehen`,
    itineraryButton: "Zum Reiseverlauf",
    home: "Startseite",
  },
});
