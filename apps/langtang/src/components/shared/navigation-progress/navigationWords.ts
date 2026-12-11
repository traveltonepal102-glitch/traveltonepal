import { defineWords } from "@/lib/i18n/words";

/** The loading screen's words (NavigationProgress). German addresses the visitor as "Sie". */
export const NAVIGATION_WORDS = defineWords({
  en: { loading: "Loading the page…" },
  de: { loading: "Die Seite wird geladen…" },
});
