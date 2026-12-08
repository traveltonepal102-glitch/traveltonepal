import { defineWords } from "@/lib/i18n/words";

/** A trek page's own fixed words: its hero's buttons (to the booking card, and WhatsApp), its breadcrumb and the other treks under it. German says "Sie". */
export const TREK_PAGE_WORDS = defineWords({
  en: { datesButton: "Check dates & prices", askButton: "Ask on WhatsApp", home: "Home", othersEyebrow: "More treks", othersTitle: "Other treks we guide" },
  de: { datesButton: "Termine & Preise", askButton: "Auf WhatsApp fragen", home: "Startseite", othersEyebrow: "Weitere Treks", othersTitle: "Weitere Treks, die wir führen" },
});
