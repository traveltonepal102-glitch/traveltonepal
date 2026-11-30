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
    askLabel: "Ask our team",
    askHeading: "Can’t find what you were looking for?",
    askText: "Ask us and we will send you the right link.",
    whatsAppMessage: "Hello! I was looking for a page on your website and could not find it.",
    emailSubject: "A page I could not find on your website",
    email: "Email",
  },
  de: {
    title: "Seite nicht gefunden",
    eyebrow: "Fehler 404",
    heading: "Diese Seite finden wir nicht",
    text: "Die Adresse ist vielleicht falsch geschrieben, oder die Seite ist umgezogen. Alles andere auf der Website ist weiterhin für Sie da.",
    home: "Zurück zur Startseite",
    contact: "Kontakt aufnehmen",
    treksHeading: "Suchen Sie einen Trek?",
    askLabel: "Fragen Sie unser Team",
    askHeading: "Sie finden nicht, was Sie gesucht haben?",
    askText: "Fragen Sie uns, und wir schicken Ihnen den richtigen Link.",
    whatsAppMessage: "Hallo! Ich habe auf Ihrer Website eine Seite gesucht und nicht gefunden.",
    emailSubject: "Eine Seite, die ich auf Ihrer Website nicht gefunden habe",
    email: "E-Mail",
  },
});
