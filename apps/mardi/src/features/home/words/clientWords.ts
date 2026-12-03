import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the home feature's own client components outside the booking card (the photo mosaic, the itinerary's
 * Outline/Detailed switch, Share), kept apart from the server's so only these go to the browser. German addresses the
 * visitor as "Sie".
 */
export const CLIENT_WORDS = defineWords({
  en: {
    gallery: {
      openPhoto: (number: number, count: number, name: string) => `Open photo ${number} of ${count}: ${name}`,
      viewAll: (count: number) => `View all photos (${count})`,
    },
    itineraryView: { label: "Itinerary view", outline: "Outline", detailed: "Detailed" },
    share: { idle: "Share", copied: "Link copied" },
  },
  de: {
    gallery: {
      openPhoto: (number: number, count: number, name: string) => `Foto ${number} von ${count} öffnen: ${name}`,
      viewAll: (count: number) => `Alle Fotos ansehen (${count})`,
    },
    itineraryView: { label: "Ansicht des Reiseverlaufs", outline: "Übersicht", detailed: "Ausführlich" },
    share: { idle: "Teilen", copied: "Link kopiert" },
  },
});
