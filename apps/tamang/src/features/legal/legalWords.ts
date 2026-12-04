import { defineWords } from "@/lib/i18n/words";

/** The legal pages' own words around the text from Pages › Legal pages (design: Terms, Privacy, Cookies, Impressum). */
export const LEGAL_WORDS = defineWords({
  en: {
    eyebrow: "Legal",
    menuLabel: "Legal pages",
    asideLabel: "Contents and questions",
    onThisPage: "On this page",
    questionTitle: "A question about this page?",
    questionText: "Ask us before you book. We would rather explain than surprise you.",
    contactUs: "Contact us",
    ownerNote: "Draft",
  },
  de: {
    eyebrow: "Rechtliches",
    menuLabel: "Rechtliche Seiten",
    asideLabel: "Inhalt und Fragen",
    onThisPage: "Auf dieser Seite",
    questionTitle: "Fragen zu dieser Seite?",
    questionText: "Fragen Sie uns vor der Buchung. Wir erklären lieber, als Sie zu überraschen.",
    contactUs: "Kontakt aufnehmen",
    ownerNote: "Entwurf",
  },
});

/** " Last updated 20 October 2026." after the intro, in the text's language (the date is written in it too). */
export const LAST_UPDATED = defineWords({
  en: (day: string) => ` Last updated ${day}.`,
  de: (day: string) => ` Zuletzt aktualisiert am ${day}.`,
});
