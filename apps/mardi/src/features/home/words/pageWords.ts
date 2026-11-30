import { defineWords } from "@/lib/i18n/words";

/** "4.9" / "4,9": a rating as the language writes it. */
const germanNumber = (value: number) => String(value).replace(".", ",");

/**
 * The words of a trek page's frame on the server (the title row, the key facts, the phone's booking bar, the other
 * treks and their cards, the adventures, "Read before you go", "Why book with Mardi Trekking", the month tiles).
 * Messages that open WhatsApp are written in the page's language. German addresses the visitor as "Sie".
 */
export const PAGE_WORDS = defineWords({
  en: {
    title: {
      glance: "Trek at a glance",
      days: (days: number) => `${days} ${days === 1 ? "Day" : "Days"}`,
      rated: (rating: number, stars: number) => `Rated ${rating} out of ${stars}, `,
      reviews: (count: number) => `${count} ${count === 1 ? "review" : "reviews"} on Google`,
      pdf: "Download PDF",
    },
    facts: "Key facts",
    mobileBar: { from: "From", perPerson: "/ person", book: "Book now" },
    otherTreks: { title: "Similar treks" },
    trekCard: {
      from: "From",
      onRequest: "Price on request",
      whatsAppMessage: (trekName: string) => `Hello! I would like to know about the ${trekName}.`,
      ask: "Ask us about it on WhatsApp",
    },
    adventures: { whatsAppMessage: "Hello! I have an idea for something to do in Nepal.", ask: "Ask on WhatsApp" },
    guides: { title: "Read before you go", all: "All blog posts", more: "More blog posts" },
    whyBook: "Why book with Mardi Trekking",
    months: { label: "Months", best: "Best time", possible: "Possible", avoid: "Avoid" },
  },
  de: {
    title: {
      glance: "Der Trek auf einen Blick",
      days: (days: number) => `${days} ${days === 1 ? "Tag" : "Tage"}`,
      rated: (rating: number, stars: number) => `Bewertet mit ${germanNumber(rating)} von ${stars}, `,
      reviews: (count: number) => `${count} ${count === 1 ? "Bewertung" : "Bewertungen"} auf Google`,
      pdf: "PDF herunterladen",
    },
    facts: "Die wichtigsten Fakten",
    mobileBar: { from: "Ab", perPerson: "/ Person", book: "Jetzt buchen" },
    otherTreks: { title: "Ähnliche Treks" },
    trekCard: {
      from: "Ab",
      onRequest: "Preis auf Anfrage",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte mehr über den ${trekName} erfahren.`,
      ask: "Fragen Sie uns auf WhatsApp danach",
    },
    adventures: { whatsAppMessage: "Hallo! Ich habe eine Idee für ein Erlebnis in Nepal.", ask: "Auf WhatsApp anfragen" },
    guides: { title: "Vor der Reise lesen", all: "Alle Blogbeiträge", more: "Weitere Blogbeiträge" },
    whyBook: "Warum Sie bei Mardi Trekking buchen sollten",
    months: { label: "Monate", best: "Beste Zeit", possible: "Möglich", avoid: "Meiden" },
  },
});
