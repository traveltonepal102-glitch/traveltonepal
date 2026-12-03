import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and parts other pages use too (the other treks and their cards, the comparison table, "Read
 * before you go", the adventures, the month bars, a review). German, the main language, says "du".
 */
export const CARD_WORDS = defineWords({
  de: {
    otherTreks: {
      eyebrow: "Weitere Treks",
      title: "Weitere Treks in der Everest-Region",
      text: "Jeder Trek ist privat und beginnt an dem Tag, den du wählst.",
      notSure: "Unsicher, welcher Trek zu dir passt?",
      notSureText: "Sag uns, wann du Zeit hast und wie fit du bist. Wir schlagen dir ehrlich die Route vor, die zu dir passt.",
      whatsAppMessage: "Hallo! Welcher Everest-Trek passt zu mir?",
      ask: "Per WhatsApp fragen",
    },
    trekCard: {
      duration: "Dauer",
      highestPoint: "Höchster Punkt",
      difficulty: "Schwierigkeit",
      bestSeason: "Beste Reisezeit",
      from: "ab",
      perPerson: "pro Person",
      onRequest: "Preis auf Anfrage",
      view: "Zum Trek",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte mehr über den ${trekName} erfahren.`,
      ask: "Frag uns",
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
    guides: { eyebrow: "Blog", title: "Vor der Reise lesen", all: "Alle Blogartikel" },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Per WhatsApp fragen" },
    months: { best: "Beste Monate", ratings: { best: "Ideal", possible: "Möglich", avoid: "Meiden" } as Record<MonthRating, string> },
    review: { stars: (rating: number) => `${rating} von 5 Sternen` },
  },
  en: {
    otherTreks: {
      eyebrow: "More treks",
      title: "More treks in the Everest region",
      text: "Every trek is private and starts on the day you choose.",
      notSure: "Not sure which trek fits you?",
      notSureText: "Tell us when you have time and how fit you are. We honestly suggest the route that suits you.",
      whatsAppMessage: "Hello! Which Everest trek fits me?",
      ask: "Ask on WhatsApp",
    },
    trekCard: {
      duration: "Duration",
      highestPoint: "Highest point",
      difficulty: "Difficulty",
      bestSeason: "Best season",
      from: "From",
      perPerson: "per person",
      onRequest: "Price on request",
      view: "View trek",
      whatsAppMessage: (trekName: string) => `Hello! I would like to know about the ${trekName}.`,
      ask: "Ask us",
    },
    compare: {
      title: "Compare at a glance",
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
    guides: { eyebrow: "Blog", title: "Read before you go", all: "All blog posts" },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    months: { best: "Best months", ratings: { best: "Best", possible: "Possible", avoid: "Avoid" } },
    review: { stars: (rating: number) => `${rating} out of 5 stars` },
  },
});
