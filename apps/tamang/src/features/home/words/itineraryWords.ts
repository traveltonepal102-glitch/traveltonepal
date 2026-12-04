import { defineWords } from "@/lib/i18n/words";

/** The itinerary's "Open all days" button (client), kept apart so only these go to the browser. */
export const OPEN_ALL_DAYS_WORDS = defineWords({
  en: { openAll: "Open all days", closeAll: "Close all days" },
  de: { openAll: "Alle Tage öffnen", closeAll: "Alle Tage schließen" },
});
