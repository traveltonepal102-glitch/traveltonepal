import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and small parts other pages use too (reviews, trek cards and the comparison table, travel
 * guide cards, the adventures, the month bars, the altitude chart, a day on the timeline).
 */
export const CARD_WORDS = defineWords({
  en: {
    reviews: {
      eyebrow: "Reviews",
      titleGoogle: "What our guests say",
      title: "What our guests say",
      count: (count: number) => `from ${count} reviews on Google`,
      copied: (isAllGoogle: boolean) => `Copied word for word from ${isAllGoogle ? "our Google profile" : "the review sites"}.`,
      readAll: "All reviews on Google",
      trekked: "Trekked with us?",
      leave: "Leave a review on Google",
      helps: "It helps the next trekker and the families we stay with.",
    },
    review: {
      stars: (rating: number) => `${rating} out of 5 stars`,
      readOnLabel: (name: string, site: string) => `Read ${name}'s review on ${site} (opens in a new tab)`,
      readOn: (site: string) => `Read on ${site}`,
    },
    otherTreks: { eyebrow: "More treks", title: "Other treks we guide", viewAll: "View all treks" },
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
      eyebrow: "Travel guides",
      title: "Read before you go",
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
      titleGoogle: "Was unsere Gäste sagen",
      title: "Was unsere Gäste sagen",
      count: (count: number) => `aus ${count} Bewertungen auf Google`,
      copied: (isAllGoogle: boolean) => `Wortgetreu übernommen ${isAllGoogle ? "aus unserem Google-Profil" : "von den Bewertungsportalen"}.`,
      readAll: "Alle Bewertungen auf Google",
      trekked: "Waren Sie mit uns unterwegs?",
      leave: "Bewerten Sie uns auf Google",
      helps: "Das hilft den nächsten Trekkern und den Familien, bei denen wir übernachten.",
    },
    review: {
      stars: (rating: number) => `${rating} von 5 Sternen`,
      readOnLabel: (name: string, site: string) => `Bewertung von ${name} auf ${site} lesen (öffnet in einem neuen Tab)`,
      readOn: (site: string) => `Auf ${site} lesen`,
    },
    otherTreks: { eyebrow: "Weitere Treks", title: "Weitere Treks mit unseren Guides", viewAll: "Alle Treks ansehen" },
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
      eyebrow: "Reiseratgeber",
      title: "Vor der Reise lesen",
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
