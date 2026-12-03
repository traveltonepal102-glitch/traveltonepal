import { defineWords } from "@/lib/i18n/words";

type StatusArgs = { total: number; q: string; topic?: string; page: number; pageCount: number; isNarrowed: boolean };

const postsCount = (total: number) => `${total} ${total === 1 ? "post" : "posts"}`;

/**
 * The blog list's fixed words (BlogsPage and its parts, the search and the topics in the browser, the "Planning a
 * trek?" card, the structured data). German addresses the visitor as "Sie"; a blog post is an "Artikel", the list "Blog".
 */
export const BLOGS_WORDS = defineWords({
  en: {
    home: "Home",
    blog: "Blog",
    /** What the page is about, for its photo's image text. */
    subject: "Blogs",
    pageCrumb: (page: number) => `Page ${page}`,
    /** "Blogs (page 2)": no two pages of the list share a title. */
    pageTitle: (title: string, page: number) => `${title} (page ${page})`,
    notFound: "Page not found",
    searchResults: "Search results",
    latestPosts: "Latest posts",
    /** "2 posts match “permit” in Planning" while narrowed down; otherwise how many posts and which page of the list this is. */
    status: ({ total, q, topic, page, pageCount, isNarrowed }: StatusArgs) => {
      const where = topic ? ` in ${topic}` : "";
      if (q) return `${postsCount(total)} ${total === 1 ? "matches" : "match"} “${q}”${where}`;
      if (isNarrowed) return `${postsCount(total)}${where}`;
      return pageCount > 1 ? `${postsCount(total)} · page ${page} of ${pageCount}` : postsCount(total);
    },
    noneFound: "No posts found",
    tryShorter: "Try a shorter word, or look through all of them.",
    newListed: "New posts will be listed here.",
    seeAll: "See all posts",
    topics: "Topics",
    allPosts: "All posts",
    pagesNav: "Blog pages",
    pageLink: (page: number) => `Page ${page}`,
    previousPage: "Previous page",
    nextPage: "Next page",
    searchLabel: "Search the blog",
    searchPlaceholder: "Search the blog",
    clearSearch: "Clear the search",
    startHere: "START HERE",
    checkedBy: (name: string) => `checked by ${name}`,
    plan: {
      eyebrow: "Planning a trek?",
      heading: "Ask a local who walks Mardi every season",
      text: "Tell us your dates and group; we reply with a plan and a clear price.",
      message: "Hello! I'm planning a trek and have a question.",
      email: "Email",
      emailSubject: (siteName: string) => `Planning a trek with ${siteName}`,
    },
  },
  de: {
    home: "Startseite",
    blog: "Blog",
    subject: "Blog",
    pageCrumb: (page: number) => `Seite ${page}`,
    pageTitle: (title: string, page: number) => `${title} (Seite ${page})`,
    notFound: "Seite nicht gefunden",
    searchResults: "Suchergebnisse",
    latestPosts: "Neueste Artikel",
    status: ({ total, q, topic, page, pageCount, isNarrowed }: StatusArgs) => {
      const where = topic ? ` im Thema „${topic}“` : "";
      if (q) return `${total} Artikel zu „${q}“${where}`;
      if (isNarrowed) return `${total} Artikel${where}`;
      return pageCount > 1 ? `${total} Artikel · Seite ${page} von ${pageCount}` : `${total} Artikel`;
    },
    noneFound: "Keine Artikel gefunden",
    tryShorter: "Versuchen Sie ein kürzeres Wort, oder sehen Sie sich alle Artikel an.",
    newListed: "Neue Artikel erscheinen hier.",
    seeAll: "Alle Artikel ansehen",
    topics: "Themen",
    allPosts: "Alle Artikel",
    pagesNav: "Seiten des Blogs",
    pageLink: (page: number) => `Seite ${page}`,
    previousPage: "Vorherige Seite",
    nextPage: "Nächste Seite",
    searchLabel: "Blog durchsuchen",
    searchPlaceholder: "Blog durchsuchen",
    clearSearch: "Suche löschen",
    startHere: "ZUM EINSTIEG",
    checkedBy: (name: string) => `geprüft von ${name}`,
    plan: {
      eyebrow: "Sie planen einen Trek?",
      heading: "Fragen Sie jemanden aus der Region, der jede Saison am Mardi unterwegs ist",
      text: "Nennen Sie uns Ihre Reisedaten und Ihre Gruppe – wir antworten mit einem Plan und einem klaren Preis.",
      message: "Hallo! Ich plane einen Trek und habe eine Frage.",
      email: "E-Mail",
      emailSubject: (siteName: string) => `Trekplanung mit ${siteName}`,
    },
  },
});
