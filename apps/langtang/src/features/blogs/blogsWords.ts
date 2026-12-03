import { defineWords } from "@/lib/i18n/words";

const guidesCount = (total: number) => `${total} ${total === 1 ? "guide" : "guides"}`;

/**
 * The travel guides page's fixed words (BlogsPage and its parts, the search and the topics in the browser, the structured
 * data). German addresses the visitor as "Sie"; a guide is an "Artikel", the page "Reiseratgeber".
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
    featuredGuide: "Featured guide",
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
    searchLabel: "Search the travel guides",
    searchPlaceholder: "Search: permits, packing, altitude…",
    clearSearch: "Clear the search",
    search: "Search",
    noMatch: (q: string) => `No guides match “${q}” yet`,
    noTopic: "No guides on this topic yet",
    comingSoon: "Our first guides are on the way",
    tryInstead: "Try “permits”, “altitude” or “teahouses”, or ask us on WhatsApp. We may write that guide next.",
    comingSoonText: "Our guides are writing them now. Until then, ask us anything on WhatsApp.",
    showAll: "Show all guides",
    readyToWalk: "Ready to walk it?",
    privateTrek: "Private trek from one person, start any day.",
    fromPerPerson: (price: string) => ` From ${price} per person.`,
    seeTrek: "See the trek and prices",
  },
  de: {
    home: "Startseite",
    travelGuides: "Reiseratgeber",
    pageCrumb: (page: number) => `Seite ${page}`,
    pageTitle: (title: string, page: number) => `${title} (Seite ${page})`,
    startHere: "Neu hier? Beginnen Sie mit diesen",
    featured: "Empfohlen",
    featuredGuide: "Empfohlener Artikel",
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
    searchPlaceholder: "Suche: Permits, Packliste, Höhe…",
    clearSearch: "Suche löschen",
    search: "Suchen",
    noMatch: (q: string) => `Noch keine Artikel zu „${q}“`,
    noTopic: "Zu diesem Thema gibt es noch keine Artikel",
    comingSoon: "Unsere ersten Artikel sind unterwegs",
    tryInstead: "Versuchen Sie „Permit“, „Höhe“ oder „Teehaus“, oder fragen Sie uns auf WhatsApp. Vielleicht schreiben wir genau diesen Artikel als Nächstes.",
    comingSoonText: "Unsere Guides schreiben sie gerade. Bis dahin fragen Sie uns gern alles auf WhatsApp.",
    showAll: "Alle Artikel anzeigen",
    readyToWalk: "Bereit für den Trek?",
    privateTrek: "Privater Trek ab einer Person, Start an jedem Tag.",
    fromPerPerson: (price: string) => ` Ab ${price} pro Person.`,
    seeTrek: "Trek und Preise ansehen",
  },
});
