import { defineWords } from "@/lib/i18n/words";

/** The legal pages' own words around the text from Pages › Legal pages. German addresses the visitor as "Sie". */
export const LEGAL_WORDS = defineWords({
  en: {
    menuLabel: "Legal pages",
    onThisPage: "On this page",
    ownerNote: "Owner note (only shown in development):",
    email: "Email",
    emailUs: "Email us",
    emailSubject: (title: string) => `Question about: ${title}`,
    whatsAppMessage: (title: string) => `Hello! I have a question about your ${title.toLowerCase()}.`,
  },
  de: {
    menuLabel: "Rechtliche Seiten",
    onThisPage: "Auf dieser Seite",
    ownerNote: "Hinweis für den Inhaber (nur in der Entwicklung sichtbar):",
    email: "E-Mail",
    emailUs: "E-Mail schreiben",
    emailSubject: (title: string) => `Frage zu: ${title}`,
    whatsAppMessage: (title: string) => `Hallo! Ich habe eine Frage zu Ihrer Seite „${title}“.`,
  },
});

/** "Last updated 20 October 2026" in the text's language (the date is written in it too). */
export const LAST_UPDATED = defineWords({
  en: (day: string) => `Last updated ${day}`,
  de: (day: string) => `Zuletzt aktualisiert am ${day}`,
});
