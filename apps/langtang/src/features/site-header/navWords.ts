import { defineWords } from "@/lib/i18n/words";

/**
 * The header's words, and the ones the footer shares with it (the pages' names, "View all treks", the logo's label).
 * German addresses the visitor as "Sie".
 */
export const NAV_WORDS = defineWords({
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    treks: "Treks",
    treksHeading: "Our Langtang treks",
    allTreks: "View all treks",
    blogs: "Langtang guides",
    about: "About us",
    contact: "Contact",
    whatsApp: "WhatsApp",
    viber: "Viber",
    email: "Email",
    licensed: "Government-licensed trekking agency",
    phoneApps: (phone: string) => `${phone} (WhatsApp, Viber)`,
  },
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    treks: "Treks",
    treksHeading: "Unsere Langtang-Treks",
    allTreks: "Alle Treks ansehen",
    blogs: "Langtang-Ratgeber",
    about: "Über uns",
    contact: "Kontakt",
    whatsApp: "WhatsApp",
    viber: "Viber",
    email: "E-Mail",
    licensed: "Staatlich lizenzierte Trekkingagentur",
    phoneApps: (phone: string) => `${phone} (WhatsApp, Viber)`,
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
});
