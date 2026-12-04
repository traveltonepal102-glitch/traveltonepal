import { defineWords } from "@/lib/i18n/words";

const guidesCount = (total: number) => `${total} ${total === 1 ? "guide" : "guides"}`;

/**
 * The travel guides page's fixed words (BlogsPage and its parts, the search and the topics in the browser, the structured
 * data).
 */
export const BLOGS_WORDS = defineWords({
  en: {
    home: "Home",
    travelGuides: "Travel guides",
    pageCrumb: (page: number) => `Page ${page}`,
    /** "Travel guides (page 2)": no two pages of the list share a title. */
    pageTitle: (title: string, page: number) => `${title} (page ${page})`,
    startHere: "New here? Start with these",
    featured: "Featured",
    read: "Read",
    allGuides: "All guides",
    searchResults: "Search results",
    /** "2 guides match “permit” in Planning", or how many there are and which page this is. */
    status: ({ total, q, topic, page, pageCount }: { total: number; q: string; topic?: string; page: number; pageCount: number }) => {
      const where = topic ? ` in ${topic}` : "";
      if (q) return `${guidesCount(total)} ${total === 1 ? "matches" : "match"} “${q}”${where}`;
      return `${guidesCount(total)}${where}${pageCount > 1 ? `, page ${page} of ${pageCount}` : ""}`;
    },
    filterByTopic: "Filter by topic",
    allTopics: "All",
    pagesNav: "Pages of travel guides",
    pageLink: (page: number) => `Page ${page}`,
    previous: "Previous",
    next: "Next",
    searchLabel: "Search the guides",
    searchPlaceholder: "e.g. homestay, permit, Gatlang",
    clearSearch: "Clear the search",
    search: "Search",
    noMatch: (q: string) => `No guides match “${q}” yet`,
    noTopic: "No guides on this topic yet",
    comingSoon: "Our first guides are on the way",
    tryInstead: "Try another word, or ask us directly.",
    comingSoonText: "Our guides are writing them now. Until then, ask us anything.",
    showAll: "Clear search",
    askUs: "Ask us",
    readyToWalk: "Ready to walk it?",
    privateTrek: "Private trek from one person, start any day.",
    seeTrek: "See the trek and price",
  },
  de: {
    home: "Startseite",
    travelGuides: "Reiseratgeber",
    pageCrumb: (page: number) => `Seite ${page}`,
    pageTitle: (title: string, page: number) => `${title} (Seite ${page})`,
    startHere: "Neu hier? Beginnen Sie mit diesen Artikeln",
    featured: "Empfohlen",
    read: "Lesen",
    allGuides: "Alle Artikel",
    searchResults: "Suchergebnisse",
    status: ({ total, q, topic, page, pageCount }: { total: number; q: string; topic?: string; page: number; pageCount: number }) => {
      const where = topic ? ` im Thema „${topic}“` : "";
      if (q) return `${total} Artikel zu „${q}“${where}`;
      return `${total} Artikel${where}${pageCount > 1 ? `, Seite ${page} von ${pageCount}` : ""}`;
    },
    filterByTopic: "Nach Thema filtern",
    allTopics: "Alle",
    pagesNav: "Seiten des Reiseratgebers",
    pageLink: (page: number) => `Seite ${page}`,
    previous: "Zurück",
    next: "Weiter",
    searchLabel: "Reiseratgeber durchsuchen",
    searchPlaceholder: "z. B. Homestay, Permit, Gatlang",
    clearSearch: "Suche löschen",
    search: "Suchen",
    noMatch: (q: string) => `Noch keine Artikel zu „${q}“`,
    noTopic: "Zu diesem Thema gibt es noch keine Artikel",
    comingSoon: "Unsere ersten Artikel sind unterwegs",
    tryInstead: "Versuchen Sie ein anderes Wort oder fragen Sie uns direkt.",
    comingSoonText: "Unsere Guides schreiben sie gerade. Bis dahin fragen Sie uns gern alles.",
    showAll: "Suche löschen",
    askUs: "Fragen Sie uns",
    readyToWalk: "Bereit für den Trek?",
    privateTrek: "Privater Trek ab einer Person, Start an jedem Tag.",
    seeTrek: "Trek und Preis ansehen",
  },
});
