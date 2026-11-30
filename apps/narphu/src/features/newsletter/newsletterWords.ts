import { defineWords } from "@/lib/i18n/words";

import type { NewsletterProblem } from "./schema";

/**
 * The newsletter's fixed words: the footer's "Letters from the valley" sign-up, its messages (the server sends only
 * which problem it was, worded here in the page's language) and the page Brevo sends a new subscriber to. German
 * addresses the visitor as "Sie".
 */
export const NEWSLETTER_WORDS = defineWords({
  en: {
    title: "Letters from the valley",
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
    } as Record<NewsletterProblem, string>,
    confirmed: {
      title: "You're subscribed",
      text: "Thank you for confirming. We'll send you news from the Nar Phu valley a few times a year: the season, Kang La Pass and new treks. Every email has an unsubscribe link, so you can leave any time.",
      seeTrek: "See the Nar Phu trek",
      readBlog: "Read the blog",
    },
  },
  de: {
    title: "Briefe aus dem Tal",
    almostDone: "Fast geschafft: Bitte sehen Sie in Ihrem Postfach nach und bestätigen Sie Ihre Anmeldung.",
    name: "Name",
    namePlaceholder: "Vor- und Nachname",
    email: "E-Mail",
    emailPlaceholder: "name@beispiel.de",
    sending: "Wird gesendet…",
    subscribe: "Anmelden",
    note: "Ein paar Mal im Jahr Neues zur Saison. Sie bestätigen zuerst per E-Mail.",
    problems: {
      check: "Bitte prüfen Sie Ihre E-Mail-Adresse.",
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      emailTooLong: "Diese E-Mail-Adresse ist zu lang.",
      nameTooLong: "Dieser Name ist zu lang.",
      notOpen: "Die Anmeldung ist noch nicht geöffnet. Bitte versuchen Sie es bald wieder.",
      notSent: "Wir konnten die Bestätigungs-E-Mail nicht senden. Bitte versuchen Sie es gleich noch einmal.",
      unreachable: "Der Server ist nicht erreichbar. Bitte versuchen Sie es erneut.",
    },
    confirmed: {
      title: "Sie sind angemeldet",
      text: "Danke für Ihre Bestätigung. Ein paar Mal im Jahr schicken wir Ihnen Neues aus dem Nar-Phu-Tal: die Saison, den Kang La Pass und neue Treks. Jede E-Mail enthält einen Abmeldelink, Sie können sich also jederzeit wieder abmelden.",
      seeTrek: "Zum Nar Phu Trek",
      readBlog: "Zum Blog",
    },
  },
});
