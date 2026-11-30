import { defineWords } from "@/lib/i18n/words";

/** The header's words: its menus, the bar of company details and the buttons. German addresses the visitor as "Sie". */
export const NAV_WORDS = defineWords({
  de: {
    home: (site: string) => `${site}, Startseite`,
    mainMenu: "Hauptmenü",
    about: "Über uns",
    contact: "Kontakt",
    otherTreks: "Weitere Treks",
    compareTreks: "Treks vergleichen",
    allTreks: "Alle Treks ansehen",
    blogs: "Blog",
    latestBlogs: "Neueste Artikel",
    allBlogs: "Alle Artikel ansehen",
    registration: (number: string) => `Reg.-Nr.: ${number}`,
    licence: (number: string) => `Lizenz: ${number}`,
    memberOf: (memberships: string) => `Mitglied bei ${memberships}`,
    email: "E-Mail",
    emailUs: "E-Mail schreiben",
    emailSubject: (site: string) => `Trekplanung mit ${site}`,
    planTrek: "Trek planen",
    planMessage: "Hallo! Ich möchte einen Trek in der Annapurna-Region planen.",
  },
  en: {
    home: (site: string) => `${site}, home`,
    mainMenu: "Main",
    about: "About",
    contact: "Contact",
    otherTreks: "Other treks",
    compareTreks: "Compare the treks",
    allTreks: "See all treks",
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
    planMessage: "Hello! I would like to plan a trek in the Annapurna region.",
  },
});

/** The phone menu's own words. */
export const MOBILE_MENU_WORDS = defineWords({
  de: { menu: "Menü", close: "Menü schließen", mainMenu: "Hauptmenü" },
  en: { menu: "Menu", close: "Close menu", mainMenu: "Main" },
});
