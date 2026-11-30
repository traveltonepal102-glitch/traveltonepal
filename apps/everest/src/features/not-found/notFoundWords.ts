import { defineWords } from "@/lib/i18n/words";

/** The 404 page's words. German addresses the visitor as "du" (the brand guide). */
export const NOT_FOUND_WORDS = defineWords({
  de: {
    title: "Seite nicht gefunden",
    eyebrow: "Fehler 404",
    heading: "Diese Seite gibt es leider nicht",
    text: "Vielleicht enthält die Adresse einen Tippfehler, oder die Seite ist umgezogen. Alles andere auf der Website ist weiterhin für dich da.",
    home: "Zur Startseite",
    contact: "Kontakt aufnehmen",
    treksHeading: "Suchst du einen Trek?",
    askHeading: "Frag unser Team",
    askText: "Sag uns, wonach du gesucht hast, und wir schicken dir den passenden Link.",
    whatsAppMessage: "Hallo! Ich habe auf eurer Website eine Seite gesucht und nicht gefunden.",
    askOnWhatsApp: "Auf WhatsApp fragen",
    emailSubject: "Seite auf eurer Website nicht gefunden",
    emailUs: "E-Mail schreiben",
  },
  en: {
    title: "Page not found",
    eyebrow: "Error 404",
    heading: "Sorry, this page doesn’t exist",
    text: "The address may be mistyped, or the page may have moved. Everything else on the website is still here for you.",
    home: "Back to the home page",
    contact: "Contact us",
    treksHeading: "Looking for a trek?",
    askHeading: "Ask our team",
    askText: "Tell us what you were looking for and we will send you the right link.",
    whatsAppMessage: "Hello! I was looking for a page on your website and could not find it.",
    askOnWhatsApp: "Ask on WhatsApp",
    emailSubject: "Page not found on your website",
    emailUs: "Email us",
  },
});
