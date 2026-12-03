import { defineWords } from "@/lib/i18n/words";

type StatusArgs = { total: number; q: string; topic?: string; page: number; pageCount: number };

const blogsCount = (total: number) => `${total} ${total === 1 ? "blog" : "blogs"}`;

/**
 * The blog list's fixed words (BlogsPage and its parts, the search and the topics in the browser, the structured data).
 * German addresses the visitor as "Sie"; a blog post is an "Artikel", the list "Blog".
 */
export const BLOGS_WORDS = defineWords({
  en: {
    home: "Home",
    blogs: "Blogs",
    pageCrumb: (page: number) => `Page ${page}`,
    /** "Blogs (page 2)": no two pages of the list share a title. */
    pageTitle: (title: string, page: number) => `${title} (page ${page})`,
    allBlogs: "All blogs",
    blogTopics: "Blog topics",
    allTopics: "All",
    searchResults: "Search results",
    latestBlogs: "Latest blogs",
    /** "2 blogs match “permit” in Planning", or how many there are and which page this is. */
    status: ({ total, q, topic, page, pageCount }: StatusArgs) => {
      const where = topic ? ` in ${topic}` : "";
      if (q) return `${blogsCount(total)} ${total === 1 ? "matches" : "match"} “${q}”${where}`;
      return `${blogsCount(total)}${where}${pageCount > 1 ? `, page ${page} of ${pageCount}` : ""}`;
    },
    noneFound: "No blogs found",
    tryShorter: "Try a shorter word, or look through all of them.",
    newListed: "New blogs will be listed here.",
    seeAll: "See all blogs",
    pagesNav: "Pages of blogs",
    pageLink: (page: number) => `Page ${page}`,
    previous: "Previous",
    next: "Next",
    searchLabel: "Search the blogs",
    searchPlaceholder: "Search the blogs",
    clearSearch: "Clear the search",
    /** The title of a list page past the end (a 404). */
    notFound: "Page not found",
  },
  de: {
    home: "Startseite",
    blogs: "Blog",
    pageCrumb: (page: number) => `Seite ${page}`,
    pageTitle: (title: string, page: number) => `${title} (Seite ${page})`,
    allBlogs: "Alle Artikel",
    blogTopics: "Themen des Blogs",
    allTopics: "Alle",
    searchResults: "Suchergebnisse",
    latestBlogs: "Neueste Artikel",
    status: ({ total, q, topic, page, pageCount }: StatusArgs) => {
      const where = topic ? ` im Thema „${topic}“` : "";
      if (q) return `${total} Artikel zu „${q}“${where}`;
      return `${total} Artikel${where}${pageCount > 1 ? `, Seite ${page} von ${pageCount}` : ""}`;
    },
    noneFound: "Keine Artikel gefunden",
    tryShorter: "Versuchen Sie ein kürzeres Wort, oder sehen Sie sich alle Artikel an.",
    newListed: "Neue Artikel erscheinen hier.",
    seeAll: "Alle Artikel ansehen",
    pagesNav: "Seiten des Blogs",
    pageLink: (page: number) => `Seite ${page}`,
    previous: "Zurück",
    next: "Weiter",
    searchLabel: "Blog durchsuchen",
    searchPlaceholder: "Blog durchsuchen",
    clearSearch: "Suche löschen",
    notFound: "Seite nicht gefunden",
  },
});
