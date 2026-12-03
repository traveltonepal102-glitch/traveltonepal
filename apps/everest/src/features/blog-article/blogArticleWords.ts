import { defaultGuideHelpBox } from "@ttn/config/guideHelpBox";

import { defineWords } from "@/lib/i18n/words";

/**
 * A blog's fixed words around its text (BlogArticlePage, its top, rail, feedback and author box, the contents list and
 * the structured data). German says "du" (the brand guide); a blog post is an "Artikel", the list "Blog".
 */
export const BLOG_ARTICLE_WORDS = defineWords({
  de: {
    home: "Startseite",
    blogs: "Blog",
    quickAnswer: "Kurz gesagt",
    questions: "Fragen und Antworten",
    team: (siteName: string) => `Team von ${siteName}`,
    aboutBlog: "Zu diesem Artikel",
    onThisPage: "Auf dieser Seite",
    keepReading: "Weiterlesen",
    by: (name: string) => `Von ${name}`,
    updated: "Aktualisiert",
    aboutAuthor: "Über den Autor",
    writtenBy: "Geschrieben von",
    checkedBy: (name: string) => `Geprüft von ${name}`,
    helpful: "War dieser Artikel hilfreich?",
    yes: "Ja",
    no: "Nein",
    thanks: "Danke für dein Feedback",
    notSaved: "Das konnten wir nicht speichern. Bitte versuch es noch einmal.",
    unreachable: "Der Server ist nicht erreichbar. Bitte versuch es noch einmal.",
    planThisTrek: "Diesen Trek planen",
    viewTrek: "Zum Trek",
    askAboutIt: "Jetzt anfragen",
    askMessage: (trek: string) => `Hallo! Ich interessiere mich für den ${trek}.`,
    email: "E-Mail",
    emailSubject: (title: string) => `Frage zu: ${title}`,
    /**
     * The help box where the blog's own words are empty: this website says "du", so not the shared German default
     * (which says "Sie").
     */
    helpBox: {
      heading: "Unsicher, wann du reisen sollst?",
      text: "Nenn uns deine Urlaubsdaten, und wir sagen dir ehrlich, was dich auf dem Trek erwartet.",
      message: "Hallo! Ich bin unsicher, wann ich trekken soll. Meine Urlaubsdaten sind: ",
    },
  },
  en: {
    home: "Home",
    blogs: "Blogs",
    quickAnswer: "Quick answer",
    questions: "Questions and answers",
    team: (siteName: string) => `${siteName} team`,
    aboutBlog: "About this blog",
    onThisPage: "On this page",
    keepReading: "Keep reading",
    by: (name: string) => `By ${name}`,
    updated: "Updated",
    aboutAuthor: "About the author",
    writtenBy: "Written by",
    checkedBy: (name: string) => `Checked by ${name}`,
    helpful: "Was this helpful?",
    yes: "Yes",
    no: "No",
    thanks: "Thanks for telling us",
    notSaved: "We could not save that. Please try again.",
    unreachable: "We could not reach the server. Please try again.",
    planThisTrek: "Plan this trek",
    viewTrek: "View the trek",
    askAboutIt: "Ask about it",
    askMessage: (trek: string) => `Hello! I would like to know about the ${trek}.`,
    email: "Email",
    emailSubject: (title: string) => `Question about: ${title}`,
    helpBox: defaultGuideHelpBox("en"),
  },
});
