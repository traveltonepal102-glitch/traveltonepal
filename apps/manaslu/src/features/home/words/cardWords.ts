import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and parts other pages use too (the other treks and their cards, the comparison table, "Read
 * before you go", the adventures, the month tiles, a review). German addresses the visitor as "Sie".
 */
export const CARD_WORDS = defineWords({
  en: {
    otherTreks: {
      eyebrow: "More treks in the region",
      title: "Other treks around Manaslu",
      /** The band's eyebrow and heading on another trek's own page. */
      onTrekPage: { eyebrow: "More treks", title: "Other treks we guide" },
      text: "Every trek is private and starts on the day you choose.",
      notSure: "Not sure which trek fits?",
      notSureText: "Tell us how many days you have and how high you want to go. We suggest a route and send a price for your group.",
      whatsAppMessage: "Hello! Which Manaslu trek fits me?",
      ask: "Ask on WhatsApp",
      compare: "Compare the treks",
    },
    trekCard: {
      highest: (altitude: string) => `Max ${altitude}`,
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
    guides: { eyebrow: "Blogs", title: "Read before you go", all: "View all blogs", topics: "Blog topics", allTopics: "All" },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    monthTiles: { best: "Best", possible: "Possible", avoid: "Avoid" },
    review: { stars: (rating: number) => `${rating} out of 5 stars` },
  },
  de: {
    otherTreks: {
      eyebrow: "Weitere Treks in der Region",
      title: "Weitere Treks rund um den Manaslu",
      onTrekPage: { eyebrow: "Weitere Treks", title: "Weitere Treks, die wir führen" },
      text: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen.",
      notSure: "Sie wissen nicht, welcher Trek passt?",
      notSureText: "Sagen Sie uns, wie viele Tage Sie haben und wie hoch Sie hinaus möchten. Wir schlagen Ihnen eine Route vor und senden Ihnen einen Preis für Ihre Gruppe.",
      whatsAppMessage: "Hallo! Welcher Manaslu-Trek passt zu mir?",
      ask: "Auf WhatsApp anfragen",
      compare: "Treks vergleichen",
    },
    trekCard: {
      highest: (altitude: string) => `Max. ${altitude}`,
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
    guides: { eyebrow: "Blog", title: "Vor der Reise lesen", all: "Alle Blogbeiträge", topics: "Blog-Themen", allTopics: "Alle" },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Auf WhatsApp anfragen" },
    monthTiles: { best: "Beste Zeit", possible: "Möglich", avoid: "Meiden" },
    review: { stars: (rating: number) => `${rating} von 5 Sternen` },
  },
});
