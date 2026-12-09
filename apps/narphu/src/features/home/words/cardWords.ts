import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the cards and parts other pages use too (the other treks and their cards, the comparison table, "Read
 * before you go", the adventures, the month bars, a review). German addresses the visitor as "Sie".
 */
export const CARD_WORDS = defineWords({
  en: {
    otherTreks: {
      eyebrow: "More treks",
      title: "Other treks we guide",
      text: "Every trek is private and starts on the day you choose.",
      notSure: "Not sure which trek fits?",
      notSureText: "Tell us your dates and fitness. We suggest the route that suits you, honestly.",
      whatsAppMessage: "Hello! Which trek fits me?",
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
      days: "Days",
      difficulty: "Difficulty",
      highestPoint: "Highest point",
      from: "From",
      link: "Link",
      thisPage: "This page",
      onRequest: "On request",
      view: "View",
    },
    guides: { eyebrow: "Blogs", title: "Read before you go", all: "All blog posts" },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    monthTiles: { best: "Best", possible: "Possible", avoid: "Avoid" },
  },
  de: {
    otherTreks: {
      eyebrow: "Weitere Treks",
      title: "Weitere Treks, die wir führen",
      text: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen.",
      notSure: "Sie wissen nicht, welcher Trek passt?",
      notSureText: "Nennen Sie uns Ihre Reisedaten und Ihre Fitness. Wir empfehlen Ihnen ehrlich die Route, die zu Ihnen passt.",
      whatsAppMessage: "Hallo! Welcher Trek passt zu mir?",
      ask: "Auf WhatsApp anfragen",
    },
    trekCard: {
      duration: "Dauer",
      highestPoint: "Höchster Punkt",
      difficulty: "Schwierigkeit",
      bestSeason: "Beste Reisezeit",
      from: "Ab",
      perPerson: "pro Person",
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
    guides: { eyebrow: "Blog", title: "Vor der Reise lesen", all: "Alle Blogbeiträge" },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Auf WhatsApp anfragen" },
    monthTiles: { best: "Beste Zeit", possible: "Möglich", avoid: "Meiden" },
  },
});
