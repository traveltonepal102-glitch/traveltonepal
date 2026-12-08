import { defineWords } from "@/lib/i18n/words";

/** The 404 page's words. German addresses the visitor as "Sie". */
export const NOT_FOUND_WORDS = defineWords({
  en: {
    title: "Page not found",
    eyebrow: "Page not found",
    heading: "This trail ends here",
    text: "The page you were looking for has moved or never existed. These paths lead somewhere:",
    home: "Back to the home page",
    paths: "Pages to go on to",
    blogs: "Plan your trip",
    contact: "Contact",
    whatsAppMessage: "Hello! I was looking for a page on your website and could not find it.",
    askOnWhatsApp: "Ask on WhatsApp",
    emailSubject: "A page I could not find on your website",
    emailUs: "Email us",
  },
  de: {
    title: "Seite nicht gefunden",
    eyebrow: "Seite nicht gefunden",
    heading: "Hier endet dieser Weg",
    text: "Die gesuchte Seite ist umgezogen oder hat nie existiert. Diese Wege führen weiter:",
    home: "Zurück zur Startseite",
    paths: "Seiten, die weiterführen",
    blogs: "Reiseplanung",
    contact: "Kontakt",
    whatsAppMessage: "Hallo! Ich habe auf Ihrer Website eine Seite gesucht und nicht gefunden.",
    askOnWhatsApp: "Auf WhatsApp fragen",
    emailSubject: "Eine Seite, die ich auf Ihrer Website nicht gefunden habe",
    emailUs: "E-Mail schreiben",
  },
});
