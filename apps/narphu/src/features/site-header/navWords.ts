import { defineWords } from "@/lib/i18n/words";

/**
 * The header's words, and the ones the footer shares with it (the pages' names, the logo's label). German addresses the
 * visitor as "Sie".
 */
export const NAV_WORDS = defineWords({
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    otherTreks: "Other treks",
    allTreks: "See all our treks",
    blogs: "Blogs",
    about: "About us",
    contact: "Contact",
    licensed: "Licensed local trekking agency in Kathmandu",
    licence: (number: string) => `· Licence ${number}`,
    email: "Email",
    emailUs: "Email us",
    emailSubject: (site: string) => `Planning a trek with ${site}`,
    planTrek: "Plan my trek",
    planMessage: "Hello! I would like to plan a Nar Phu trek.",
  },
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    otherTreks: "Weitere Treks",
    allTreks: "Alle unsere Treks ansehen",
    blogs: "Blog",
    about: "Über uns",
    contact: "Kontakt",
    licensed: "Lizenzierte einheimische Trekkingagentur in Kathmandu",
    licence: (number: string) => `· Lizenz ${number}`,
    email: "E-Mail",
    emailUs: "E-Mail schreiben",
    emailSubject: (site: string) => `Trekplanung mit ${site}`,
    planTrek: "Meinen Trek planen",
    planMessage: "Hallo! Ich möchte einen Nar-Phu-Trek planen.",
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
});
