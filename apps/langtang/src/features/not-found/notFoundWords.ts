import { defineWords } from "@/lib/i18n/words";

/** The 404 page's words (design: 404 page) and its popular links. German addresses the visitor as "Sie". */
export const NOT_FOUND_WORDS = defineWords({
  en: {
    title: "Page not found",
    eyebrow: "Error 404 · Page not found",
    heading: "This trail doesn’t go anywhere.",
    text: "The page you were looking for has moved or never existed. Even our guides take a wrong turn sometimes. Here is the way back to the valley.",
    backToTrek: "Back to the trek",
    whatsAppMessage: "Hello! I was looking for a page on your website and could not find it.",
    askOnWhatsApp: "Ask us on WhatsApp",
    popularHeading: "Most people were looking for",
    search: { label: "Search the travel guides", placeholder: "Search the travel guides, e.g. permits", button: "Search" },
    links: {
      itineraryTitle: (days: number) => `${days}-day itinerary`,
      itineraryText: (trek: string) => `Day by day on the ${trek}.`,
      priceTitle: "Price for your group",
      priceText: (price: string) => `From ${price} per person, by group size.`,
      aboutTitle: "About our team",
      aboutText: "Local guides from the Langtang region.",
    },
  },
  de: {
    title: "Seite nicht gefunden",
    eyebrow: "Fehler 404 · Seite nicht gefunden",
    heading: "Dieser Weg führt nirgendwohin.",
    text: "Die gesuchte Seite ist umgezogen oder hat nie existiert. Auch unsere Guides biegen manchmal falsch ab. Hier geht es zurück ins Tal.",
    backToTrek: "Zurück zum Trek",
    whatsAppMessage: "Hallo! Ich habe auf Ihrer Website eine Seite gesucht und nicht gefunden.",
    askOnWhatsApp: "Fragen Sie uns auf WhatsApp",
    popularHeading: "Das suchen die meisten Besucher",
    search: { label: "Reiseratgeber durchsuchen", placeholder: "Reiseratgeber durchsuchen, z. B. Genehmigungen", button: "Suchen" },
    links: {
      itineraryTitle: (days: number) => `Reiseverlauf in ${days} Tagen`,
      itineraryText: (trek: string) => `Tag für Tag auf dem ${trek}.`,
      priceTitle: "Preis für Ihre Gruppe",
      priceText: (price: string) => `Ab ${price} pro Person, je nach Gruppengröße.`,
      aboutTitle: "Über unser Team",
      aboutText: "Einheimische Guides aus der Langtang-Region.",
    },
  },
});
