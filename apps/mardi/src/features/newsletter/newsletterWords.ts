import { defineWords } from "@/lib/i18n/words";

import type { NewsletterProblem } from "./schema";

/**
 * The newsletter's fixed words: the footer's sign-up, its messages (the server sends only which problem it was, worded
 * here in the page's language) and the page Brevo sends a new subscriber to. German addresses the visitor as "Sie".
 */
export const NEWSLETTER_WORDS = defineWords({
  en: {
    title: "Newsletter",
    almostDone: "Almost done: check your inbox and confirm your subscription.",
    emailLabel: "Email for the newsletter",
    emailPlaceholder: "Your email",
    sending: "Sending…",
    subscribe: "Subscribe",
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
      /** The browser tab's title. */
      documentTitle: "You're subscribed",
      crumb: "Newsletter",
      label: "Subscription confirmed",
      title: "You’re subscribed",
      intro:
        "Thank you for confirming. We’ll write a few times a year with season news, trail conditions and packing tips for the Mardi Himal and the treks around Pokhara. Every email has an unsubscribe link, so you can leave any time.",
      seeTrek: "See the Mardi Himal Trek",
      readBlog: "Read the blog",
    },
  },
  de: {
    title: "Newsletter",
    almostDone: "Fast geschafft: Bitte sehen Sie in Ihrem Postfach nach und bestätigen Sie Ihre Anmeldung.",
    emailLabel: "E-Mail-Adresse für den Newsletter",
    emailPlaceholder: "Ihre E-Mail-Adresse",
    sending: "Wird gesendet…",
    subscribe: "Anmelden",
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
      documentTitle: "Sie sind angemeldet",
      crumb: "Newsletter",
      label: "Anmeldung bestätigt",
      title: "Sie sind angemeldet",
      intro:
        "Danke für Ihre Bestätigung. Ein paar Mal im Jahr schreiben wir Ihnen mit Neuem zur Saison, zum Zustand der Wege und mit Packtipps für den Mardi Himal und die Treks rund um Pokhara. Jede E-Mail enthält einen Abmeldelink, Sie können sich also jederzeit wieder abmelden.",
      seeTrek: "Zum Mardi Himal Trek",
      readBlog: "Zum Blog",
    },
  },
});
