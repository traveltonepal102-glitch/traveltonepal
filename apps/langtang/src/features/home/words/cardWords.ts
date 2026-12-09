import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and small parts other pages use too (reviews, trek cards and the comparison table, travel
 * guide cards, the adventures, the month bars, the altitude chart, a day on the timeline). German addresses as "Sie".
 */
export const CARD_WORDS = defineWords({
  en: {
    reviews: {
      eyebrow: "Reviews",
      titleGoogle: "What trekkers say on Google",
      title: "What our trekkers say",
      copied: (isAllGoogle: boolean) => `Real reviews, copied word for word from ${isAllGoogle ? "Google" : "the review sites"}. Click one to read it there.`,
    },
    otherTreks: { eyebrow: "More Langtang", title: "Other treks in the Langtang region", viewAll: "View all treks" },
    trekCard: { from: "From", perPerson: "per person", fromPrice: (price: string) => `from ${price}` },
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
    guides: {
      eyebrow: "Langtang travel guides",
      title: "Read before you go",
      text: "Honest answers from our guides on difficulty, seasons, costs and the trail.",
      all: "All travel guides",
    },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    monthTiles: { best: "Best", possible: "Possible", avoid: "Avoid" },
    altitudeChart: {
      title: "Altitude by day",
      highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
      day: "Day",
      place: "Place",
      altitude: "Altitude",
      highestPoint: ", the highest point",
    },
    timelineDay: { day: "Day", title: (number: number, title: string) => `Day ${number}: ${title}`, highPoint: "High point" },
  },
  de: {
    reviews: {
      eyebrow: "Bewertungen",
      titleGoogle: "Was Trekker auf Google sagen",
      title: "Was unsere Trekker sagen",
      copied: (isAllGoogle: boolean) => `Echte Bewertungen, wortgetreu übernommen ${isAllGoogle ? "von Google" : "von den Bewertungsportalen"}. Ein Klick öffnet sie dort.`,
    },
    otherTreks: { eyebrow: "Mehr Langtang", title: "Weitere Treks in der Langtang-Region", viewAll: "Alle Treks ansehen" },
    trekCard: { from: "Ab", perPerson: "pro Person", fromPrice: (price: string) => `ab ${price}` },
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
    guides: {
      eyebrow: "Langtang-Ratgeber",
      title: "Vor der Reise lesen",
      text: "Ehrliche Antworten unserer Guides zu Schwierigkeit, Reisezeiten, Kosten und dem Trail.",
      all: "Alle Reiseratgeber",
    },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Auf WhatsApp anfragen" },
    monthTiles: { best: "Beste Zeit", possible: "Möglich", avoid: "Meiden" },
    altitudeChart: {
      title: "Höhe pro Tag",
      highest: (altitude: string, place: string, day: number) => `Höchster Punkt: ${altitude}, ${place} (Tag ${day})`,
      day: "Tag",
      place: "Ort",
      altitude: "Höhe",
      highestPoint: ", der höchste Punkt",
    },
    timelineDay: { day: "Tag", title: (number: number, title: string) => `Tag ${number}: ${title}`, highPoint: "Höchster Punkt" },
  },
});
