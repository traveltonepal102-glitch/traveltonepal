import { defineWords } from "@/lib/i18n/words";

type StatusArgs = { total: number; q: string; topic?: string; page: number; pageCount: number };

const guidesCount = (total: number) => `${total} ${total === 1 ? "guide" : "guides"}`;

/**
 * The blog list's fixed words (BlogsPage and its parts, the search and the topics in the browser, the structured data).
 * English calls the posts "guides" and the list "Plan your trip", as the design and the menu do; German addresses the
 * visitor as "Sie", a post is an "Artikel" and the list "Reiseplanung".
 */
export const BLOGS_WORDS = defineWords({
  en: {
    home: "Home",
    blogs: "Plan your trip",
    pageCrumb: (page: number) => `Page ${page}`,
    /** "Blogs (page 2)": no two pages of the list share a title. */
    pageTitle: (title: string, page: number) => `${title} (page ${page})`,
    allBlogs: "All guides",
    blogTopics: "Topics",
    allTopics: "All guides",
    searchResults: "Search results",
    latestBlogs: "All guides",
    /** "2 blogs match “permit” in Planning", or how many there are and which page this is. */
    status: ({ total, q, topic, page, pageCount }: StatusArgs) => {
      const where = topic ? ` in ${topic}` : "";
      if (q) return `${guidesCount(total)} ${total === 1 ? "matches" : "match"} “${q}”${where}`;
      return `${guidesCount(total)}${where}${pageCount > 1 ? `, page ${page} of ${pageCount}` : ""}`;
    },
    noneFound: "No guides found",
    tryShorter: "Try a shorter word, or look through all of them.",
    newListed: "New guides will be listed here.",
    seeAll: "See all guides",
    pagesNav: "Pages of guides",
    pageLink: (page: number) => `Page ${page}`,
    previous: "Previous page",
    next: "Next page",
    searchLabel: "Search the guides",
    searchPlaceholder: "Search: permits, altitude, packing…",
    searchButton: "Search",
    clearSearch: "Clear the search",
    startHere: "Start here",
    readGuide: "Read the guide",
    ask: {
      eyebrow: "Can't find it?",
      title: "Ask the team that plans every Kanchenjunga trek",
      text: "A real person answers, usually within a few hours.",
      button: "Ask on WhatsApp",
      message: "Hello! I have a question about planning a Kanchenjunga trek.",
    },
  },
  de: {
    home: "Startseite",
    blogs: "Reiseplanung",
    pageCrumb: (page: number) => `Seite ${page}`,
    pageTitle: (title: string, page: number) => `${title} (Seite ${page})`,
    allBlogs: "Alle Artikel",
    blogTopics: "Themen",
    allTopics: "Alle Artikel",
    searchResults: "Suchergebnisse",
    latestBlogs: "Alle Artikel",
    status: ({ total, q, topic, page, pageCount }: StatusArgs) => {
      const where = topic ? ` im Thema „${topic}“` : "";
      if (q) return `${total} Artikel zu „${q}“${where}`;
      return `${total} Artikel${where}${pageCount > 1 ? `, Seite ${page} von ${pageCount}` : ""}`;
    },
    noneFound: "Keine Artikel gefunden",
    tryShorter: "Versuchen Sie ein kürzeres Wort, oder sehen Sie sich alle Artikel an.",
    newListed: "Neue Artikel erscheinen hier.",
    seeAll: "Alle Artikel ansehen",
    pagesNav: "Seiten der Artikel",
    pageLink: (page: number) => `Seite ${page}`,
    previous: "Vorherige Seite",
    next: "Nächste Seite",
    searchLabel: "Artikel durchsuchen",
    searchPlaceholder: "Suche: Permits, Höhe, Packliste …",
    searchButton: "Suchen",
    clearSearch: "Suche löschen",
    startHere: "Hier anfangen",
    readGuide: "Artikel lesen",
    ask: {
      eyebrow: "Nichts gefunden?",
      title: "Fragen Sie das Team, das jeden Kanchenjunga-Trek plant",
      text: "Ein Mensch antwortet Ihnen, meist innerhalb weniger Stunden.",
      button: "Auf WhatsApp fragen",
      message: "Hallo! Ich habe eine Frage zur Planung eines Kanchenjunga-Treks.",
    },
  },
});
