import { defineWords } from "@/lib/i18n/words";

/**
 * The header's words, and the ones the footer shares with it (the pages' names, the logo's label). German addresses the
 * visitor as "Sie".
 */
export const NAV_WORDS = defineWords({
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    treks: "Treks",
    allTreks: "View all treks",
    blogs: "Blog",
    about: "About us",
    contact: "Contact",
    tagline: "Private Mardi Himal treks from Pokhara · start any day you choose",
    onGoogle: (rating: string) => `${rating} on Google`,
    googleReviews: "Google reviews",
    email: "Email",
    sendMessage: "Send a message",
    emailUs: "Email us",
    emailSubject: (site: string) => `Planning a trek with ${site}`,
  },
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    treks: "Treks",
    allTreks: "Alle Treks ansehen",
    blogs: "Blog",
    about: "Über uns",
    contact: "Kontakt",
    tagline: "Private Mardi-Himal-Treks ab Pokhara · Start an jedem Tag Ihrer Wahl",
    onGoogle: (rating: string) => `${rating} bei Google`,
    googleReviews: "Google-Bewertungen",
    email: "E-Mail",
    sendMessage: "Nachricht senden",
    emailUs: "E-Mail schreiben",
    emailSubject: (site: string) => `Trekplanung mit ${site}`,
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
});
