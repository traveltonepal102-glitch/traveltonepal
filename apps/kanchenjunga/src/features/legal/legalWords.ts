import { defineWords } from "@/lib/i18n/words";

/** The legal pages' own words around the text from Pages › Legal pages. German addresses the visitor as "Sie". */
export const LEGAL_WORDS = defineWords({
  en: {
    home: "Home",
    eyebrow: "Legal",
    menuLabel: "Legal pages",
    onThisPage: "On this page",
    download: "Download as PDF",
    ownerNote: "Owner note (only shown in development):",
    questionTitle: "Questions about this page?",
    aboutPage: "About this page",
    writeTo: "Write to",
    orWhatsApp: "or ask on WhatsApp.",
    askOnWhatsApp: "Ask us on WhatsApp and we will explain anything that is not clear.",
    emailSubject: (title: string) => `Question about: ${title}`,
    whatsAppMessage: (title: string) => `Hello! I have a question about your ${title.toLowerCase()}.`,
  },
  de: {
    home: "Startseite",
    eyebrow: "Rechtliches",
    menuLabel: "Rechtliche Seiten",
    onThisPage: "Auf dieser Seite",
    download: "Als PDF herunterladen",
    ownerNote: "Hinweis für den Inhaber (nur in der Entwicklung sichtbar):",
    questionTitle: "Fragen zu dieser Seite?",
    aboutPage: "Zu dieser Seite",
    writeTo: "Schreiben Sie an",
    orWhatsApp: "oder fragen Sie per WhatsApp.",
    askOnWhatsApp: "Fragen Sie uns per WhatsApp, und wir erklären Ihnen alles, was unklar ist.",
    emailSubject: (title: string) => `Frage zu: ${title}`,
    whatsAppMessage: (title: string) => `Hallo! Ich habe eine Frage zu Ihrer Seite „${title}“.`,
  },
});

/** "Last updated 20 October 2026" in the text's language (the date is written in it too). */
export const LAST_UPDATED = defineWords({
  en: (day: string) => `Last updated ${day}`,
  de: (day: string) => `Zuletzt aktualisiert am ${day}`,
});
