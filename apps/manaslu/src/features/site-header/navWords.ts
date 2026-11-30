import { defineWords } from "@/lib/i18n/words";

/** The header's words: its menus, the bar of company details and the buttons. German addresses the visitor as "Sie". */
export const NAV_WORDS = defineWords({
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    updates: "Manaslu Updates",
    about: "About",
    contact: "Contact",
    otherTreks: "Other treks",
    compareTreks: "Compare the treks",
    seeTreks: "See the treks",
    blogs: "Blogs",
    latestBlogs: "Latest blogs",
    allBlogs: "View all blogs",
    registration: (number: string) => `Govt reg: ${number}`,
    licence: (number: string) => `Licence: ${number}`,
    memberOf: (memberships: string) => `Member of ${memberships}`,
    email: "Email",
    emailUs: "Email us",
    emailSubject: (site: string) => `Planning a trek with ${site}`,
    planTrek: "Plan my trek",
    planMessage: "Hello! I would like to plan a trek in the Manaslu region.",
  },
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    updates: "Manaslu aktuell",
    about: "Über uns",
    contact: "Kontakt",
    otherTreks: "Weitere Treks",
    compareTreks: "Treks vergleichen",
    seeTreks: "Treks ansehen",
    blogs: "Blog",
    latestBlogs: "Neueste Blogbeiträge",
    allBlogs: "Alle Blogbeiträge ansehen",
    registration: (number: string) => `Staatl. Registrierung: ${number}`,
    licence: (number: string) => `Lizenz: ${number}`,
    memberOf: (memberships: string) => `Mitglied bei ${memberships}`,
    email: "E-Mail",
    emailUs: "E-Mail schreiben",
    emailSubject: (site: string) => `Trekplanung mit ${site}`,
    planTrek: "Meinen Trek planen",
    planMessage: "Hallo! Ich möchte einen Trek in der Manaslu-Region planen.",
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
});
