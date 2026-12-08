import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and parts other pages use too (the other treks and their cards, the comparison table, "Read
 * before you go", the adventures, the month bars, a review). German addresses the visitor as "Sie".
 */
export const CARD_WORDS = defineWords({
  en: {
    otherTreks: { eyebrow: "More treks in the far east", title: "Other Kanchenjunga treks" },
    trekCard: {
      highestPoint: "Highest point",
      from: "From",
      onRequest: "Price on request",
      view: "View trek",
      whatsAppMessage: (trekName: string) => `Hello! I would like to know about the ${trekName}.`,
      ask: "Ask us",
    },
    compare: {
      title: "Compare at a glance",
      trek: "Trek",
      days: "Days",
      difficulty: "Difficulty",
      highestPoint: "Highest point",
      from: "From",
      link: "Link",
      thisPage: "This page",
      onRequest: "On request",
      view: "View",
    },
    guides: { eyebrow: "Read before you go", title: "Plan your Kanchenjunga trek", all: "All travel guides" },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    monthTiles: { best: "Best", possible: "Possible", avoid: "Not advised" },
    review: { stars: (rating: number) => `${rating} out of 5 stars`, readOn: (site: string) => `Read more on ${site}` },
  },
  de: {
    otherTreks: { eyebrow: "Weitere Treks im fernen Osten", title: "Weitere Kanchenjunga-Treks" },
    trekCard: {
      highestPoint: "Höchster Punkt",
      from: "Ab",
      onRequest: "Preis auf Anfrage",
      view: "Trek ansehen",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte mehr über den ${trekName} erfahren.`,
      ask: "Fragen Sie uns",
    },
    compare: {
      title: "Auf einen Blick",
      trek: "Trek",
      days: "Tage",
      difficulty: "Schwierigkeit",
      highestPoint: "Höchster Punkt",
      from: "Ab",
      link: "Link",
      thisPage: "Diese Seite",
      onRequest: "Auf Anfrage",
      view: "Ansehen",
    },
    guides: { eyebrow: "Vor der Reise lesen", title: "Planen Sie Ihren Kanchenjunga-Trek", all: "Alle Reiseratgeber" },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Auf WhatsApp anfragen" },
    monthTiles: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht empfohlen" },
    review: { stars: (rating: number) => `${rating} von 5 Sternen`, readOn: (site: string) => `Mehr auf ${site} lesen` },
  },
});
