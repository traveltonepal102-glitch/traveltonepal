import { defineWords } from "@/lib/i18n/words";

/** The legal pages' own words around the text from Pages › Legal pages. German addresses the visitor as "du". */
export const LEGAL_WORDS = defineWords({
  de: {
    home: "Startseite",
    legal: "Rechtliches",
    menuLabel: "Rechtliche Seiten",
    lastUpdated: (day: string) => `Zuletzt aktualisiert: ${day}`,
    readingTime: (minutes: number, sections: number) => `ca. ${minutes} Min. Lesezeit · ${sections} Abschnitte`,
    ownerNote: "Hinweis für den Betreiber (nur in der Entwicklung sichtbar):",
    onThisPage: "Auf dieser Seite",
    questionTitle: "Frage zu dieser Seite?",
    questionText: "Schreib uns, wir erklären dir gern alles, was unklar ist.",
    email: "E-Mail",
    emailSubject: (title: string) => `Frage zu: ${title}`,
    whatsAppMessage: (title: string) => `Hallo! Ich habe eine Frage zu eurer Seite „${title}“.`,
    print: "Drucken oder als PDF speichern",
  },
  en: {
    home: "Home",
    legal: "Legal",
    menuLabel: "Legal pages",
    lastUpdated: (day: string) => `Last updated: ${day}`,
    readingTime: (minutes: number, sections: number) => `About ${minutes} min read · ${sections} ${sections === 1 ? "section" : "sections"}`,
    ownerNote: "Owner note (only shown in development):",
    onThisPage: "On this page",
    questionTitle: "A question about this page?",
    questionText: "Write to us and we will gladly explain anything that is not clear.",
    email: "Email",
    emailSubject: (title: string) => `Question about: ${title}`,
    whatsAppMessage: (title: string) => `Hello! I have a question about your page “${title}”.`,
    print: "Print or save as PDF",
  },
});
