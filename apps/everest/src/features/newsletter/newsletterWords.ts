import { defineWords } from "@/lib/i18n/words";

import type { NewsletterProblem } from "./schema";

/**
 * The newsletter's fixed words: the footer's "Post aus dem Khumbu" sign-up, its messages (the server sends only which
 * problem it was, worded here in the page's language) and the page Brevo sends a new subscriber to. German says "du".
 */
export const NEWSLETTER_WORDS = defineWords({
  de: {
    title: "Post aus dem Khumbu",
    almostDone: "Fast geschafft: Schau in dein Postfach und bestätige deine Anmeldung.",
    name: "Name",
    namePlaceholder: "Vor- und Nachname",
    email: "E-Mail",
    emailPlaceholder: "du@beispiel.de",
    sending: "Wird gesendet…",
    subscribe: "Anmelden",
    note: "Ein paar Mal im Jahr Neues zur Saison. Du bestätigst zuerst per E-Mail.",
    problems: {
      check: "Bitte prüf deine E-Mail-Adresse.",
      invalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      emailTooLong: "Diese E-Mail-Adresse ist zu lang.",
      nameTooLong: "Dieser Name ist zu lang.",
      notOpen: "Die Anmeldung ist noch nicht geöffnet. Bitte versuch es bald wieder.",
      notSent: "Wir konnten die Bestätigungs-E-Mail nicht senden. Bitte versuch es gleich noch einmal.",
      unreachable: "Wir konnten den Server nicht erreichen. Bitte versuch es noch einmal.",
    } as Record<NewsletterProblem, string>,
    confirmed: {
      /** The browser tab's title (the page is noindex). */
      pageTitle: "Anmeldung bestätigt",
      title: "Du bist angemeldet",
      text: "Danke für deine Bestätigung. Ein paar Mal im Jahr schicken wir dir Neues aus dem Khumbu: die Saison, die Wege zum Everest und neue Treks. Jede E-Mail hat einen Abmeldelink, du kannst dich also jederzeit wieder abmelden.",
      seeTrek: "Zum Everest Base Camp Trek",
      readBlog: "Zum Blog",
    },
  },
  en: {
    title: "Letters from the Khumbu",
    almostDone: "Almost done: check your inbox and confirm your subscription.",
    name: "Name",
    namePlaceholder: "Full name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    sending: "Sending…",
    subscribe: "Subscribe",
    note: "Season news a few times a year. You confirm by email first.",
    problems: {
      check: "Please check your email address.",
      invalidEmail: "Please enter a valid email address.",
      emailTooLong: "That email address is too long.",
      nameTooLong: "That name is too long.",
      notOpen: "Sign-up is not open yet. Please try again soon.",
      notSent: "We couldn't send the confirmation email. Please try again in a moment.",
      unreachable: "We could not reach the server. Please try again.",
    },
    confirmed: {
      pageTitle: "Subscription confirmed",
      title: "You're subscribed",
      text: "Thank you for confirming. We'll send you news from the Khumbu a few times a year: the season, the trails to Everest and new treks. Every email has an unsubscribe link, so you can leave any time.",
      seeTrek: "See the Everest Base Camp Trek",
      readBlog: "Read the blog",
    },
  },
});
