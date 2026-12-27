import { defineWords } from "@/lib/i18n/words";

/** The header's words, and the ones the footer shares with it (the pages' names, the logo's label). */
export const NAV_WORDS = defineWords({
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    /** The menu's first link (design: "The trek"); "Treks" when it opens a list of several treks. */
    theTrek: "The trek",
    treks: "Treks",
    allTreks: "View all treks",
    treksHeading: "Our treks",
    blogs: "Travel guides",
    about: "About us",
    contact: "Contact",
    whatsApp: "WhatsApp",
    viber: "Viber",
    email: "Email",
    /** The top strip's line on the left (design: the top bar). */
    team: "Local trekking team · Kathmandu and Rasuwa, Nepal",
  },
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    theTrek: "Der Trek",
    treks: "Treks",
    allTreks: "Alle Treks ansehen",
    treksHeading: "Unsere Treks",
    blogs: "Reiseratgeber",
    about: "Über uns",
    contact: "Kontakt",
    whatsApp: "WhatsApp",
    viber: "Viber",
    email: "E-Mail",
    team: "Einheimisches Trekkingteam · Kathmandu und Rasuwa, Nepal",
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
});
