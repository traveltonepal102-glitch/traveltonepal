import { defineWords } from "@/lib/i18n/words";

/** The 404 page's words. German addresses the visitor as "Sie". */
export const NOT_FOUND_WORDS = defineWords({
  en: {
    title: "Page not found",
    eyebrow: "Error 404",
    heading: "We can’t find that page",
    text: "The address may be mistyped, or the page may have moved. Everything else on the website is still here.",
    home: "Back to the home page",
    contact: "Contact us",
    treksHeading: "Looking for a trek?",
    askHeading: "Ask our team",
    askText: "Tell us what you were looking for and we will send you the right link.",
    whatsAppMessage: "Hello! I was looking for a page on your website and could not find it.",
    askOnWhatsApp: "Ask on WhatsApp",
    emailSubject: "A page I could not find on your website",
    emailUs: "Email us",
  },
  de: {
    title: "Seite nicht gefunden",
    eyebrow: "Fehler 404",
    heading: "Diese Seite finden wir nicht",
    text: "Die Adresse ist vielleicht falsch geschrieben, oder die Seite ist umgezogen. Alles andere auf der Website ist weiterhin für Sie da.",
    home: "Zurück zur Startseite",
    contact: "Kontakt aufnehmen",
    treksHeading: "Suchen Sie einen Trek?",
    askHeading: "Fragen Sie unser Team",
    askText: "Sagen Sie uns, was Sie gesucht haben, und wir schicken Ihnen den richtigen Link.",
    whatsAppMessage: "Hallo! Ich habe auf Ihrer Website eine Seite gesucht und nicht gefunden.",
    askOnWhatsApp: "Auf WhatsApp fragen",
    emailSubject: "Eine Seite, die ich auf Ihrer Website nicht gefunden habe",
    emailUs: "E-Mail schreiben",
  },
});
