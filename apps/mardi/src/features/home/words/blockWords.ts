import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the column's smaller blocks on the server: "Dates and availability", the founder's story card and the
 * comparison table (a blog's trek block shows it too). German addresses the visitor as "Sie".
 */
export const BLOCK_WORDS = defineWords({
  en: {
    months: { text: "Every trek is private and starts on the day you choose. Green months are the best time to go." },
    founder: { label: "Our story", link: "Read our story" },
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
      /** After "View", for screen readers. */
      viewTrek: (trekName: string) => ` the ${trekName}`,
    },
  },
  de: {
    months: { text: "Jeder Trek ist privat und beginnt an dem Tag, den Sie wählen. Grüne Monate sind die beste Reisezeit." },
    founder: { label: "Unsere Geschichte", link: "Unsere Geschichte lesen" },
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
      viewTrek: (trekName: string) => `: ${trekName}`,
    },
  },
});
