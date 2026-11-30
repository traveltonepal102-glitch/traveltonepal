import { defineWords } from "@/lib/i18n/words";

/** The legal pages' own words around the text from Pages › Legal pages. German addresses the visitor as "Sie". */
export const LEGAL_WORDS = defineWords({
  de: {
    home: "Startseite",
    legal: "Rechtliches",
    eyebrow: "Rechtliche Informationen",
    menuLabel: "Rechtliche Seiten",
    onThisPage: "Auf dieser Seite",
    download: "Als PDF herunterladen",
    ownerNote: "Hinweis für den Betreiber (nur in der Entwicklung sichtbar):",
    questionTitle: "Fragen zu dieser Seite?",
    questionText: "Schreiben Sie uns, wir erklären Ihnen gern alles, was unklar ist.",
    email: "E-Mail",
    emailSubject: (title: string) => `Frage zu: ${title}`,
    whatsAppMessage: (title: string) => `Hallo! Ich habe eine Frage zu Ihrer Seite „${title}“.`,
  },
  en: {
    home: "Home",
    legal: "Legal",
    eyebrow: "Legal information",
    menuLabel: "Legal pages",
    onThisPage: "On this page",
    download: "Download as PDF",
    ownerNote: "Owner note (only shown in development):",
    questionTitle: "Questions about this page?",
    questionText: "Write to us and we will gladly explain anything that is not clear.",
    email: "Email",
    emailSubject: (title: string) => `Question about: ${title}`,
    whatsAppMessage: (title: string) => `Hello! I have a question about your page “${title}”.`,
  },
});

/** "Zuletzt aktualisiert: 20. Oktober 2026" in the text's language (the date is written in it too). */
export const LAST_UPDATED = defineWords({
  de: (day: string) => `Zuletzt aktualisiert: ${day}`,
  en: (day: string) => `Last updated: ${day}`,
});
