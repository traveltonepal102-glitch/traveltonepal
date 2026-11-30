import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and parts other pages use too (the other treks and their cards, the comparison table, "Read
 * before you go", the adventures, the month tiles). German addresses the visitor as "Sie".
 */
export const CARD_WORDS = defineWords({
  de: {
    otherTreks: {
      eyebrow: "Weitere Treks in der Region",
      title: "Weitere Treks rund um die Annapurna",
      text: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen.",
      notSure: "Unsicher, welcher Trek passt?",
      notSureText: "Sagen Sie uns, wie viele Tage Sie haben und wie hoch Sie hinauswollen. Wir schlagen Ihnen eine Route vor und schicken einen Preis für Ihre Gruppe.",
      whatsAppMessage: "Hallo! Welcher Annapurna-Trek passt zu mir?",
      ask: "Per WhatsApp fragen",
      compare: "Treks vergleichen",
    },
    trekCard: {
      highest: (altitude: string) => `Max. ${altitude}`,
      from: "ab",
      onRequest: "Preis auf Anfrage",
      view: "Zum Trek",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte mehr über den ${trekName} erfahren.`,
      ask: "Fragen Sie uns",
    },
    compare: {
      title: "Treks im Vergleich",
      trek: "Trek",
      days: "Dauer",
      difficulty: "Schwierigkeit",
      highestPoint: "Höchster Punkt",
      from: "Preis ab",
      link: "Link",
      thisPage: "Diese Seite",
      onRequest: "Auf Anfrage",
      view: "Ansehen",
    },
    guides: { eyebrow: "Blog", title: "Vor der Reise lesen", all: "Alle Blogartikel", topics: "Blog-Themen", allTopics: "Alle" },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Per WhatsApp fragen" },
    monthTiles: { best: "Beste Zeit", possible: "Möglich", avoid: "Nicht empfohlen" },
  },
  en: {
    otherTreks: {
      eyebrow: "More treks in the region",
      title: "Other treks around Annapurna",
      text: "Every trek is private and starts on the day you choose.",
      notSure: "Not sure which trek fits?",
      notSureText: "Tell us how many days you have and how high you want to go. We suggest a route and send a price for your group.",
      whatsAppMessage: "Hello! Which Annapurna trek fits me?",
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
      title: "The treks at a glance",
      trek: "Trek",
      days: "Duration",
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
    monthTiles: { best: "Best", possible: "Possible", avoid: "Not recommended" },
  },
});
