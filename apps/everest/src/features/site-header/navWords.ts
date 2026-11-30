import { defineWords } from "@/lib/i18n/words";

/**
 * The header's words, and the ones the footer shares with it (the pages' names, the logo's label, the call to plan a
 * trek). German addresses the visitor as "du".
 */
export const NAV_WORDS = defineWords({
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    treks: "Treks",
    allTreks: "Alle unsere Treks",
    blogs: "Blog",
    about: "Über uns",
    contact: "Kontakt",
    email: "E-Mail",
    emailUs: "E-Mail schreiben",
    emailSubject: (site: string) => `Trekplanung mit ${site}`,
    planTrek: "Trek planen",
    planMessage: "Hallo! Ich möchte einen Trek in der Everest-Region planen.",
  },
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    treks: "Treks",
    allTreks: "See all our treks",
    blogs: "Blogs",
    about: "About us",
    contact: "Contact",
    email: "Email",
    emailUs: "Email us",
    emailSubject: (site: string) => `Planning a trek with ${site}`,
    planTrek: "Plan my trek",
    planMessage: "Hello! I would like to plan a trek in the Everest region.",
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
});
