import { defineWords } from "@/lib/i18n/words";

/** The Contact page's fixed words around the form: the top, the cards beside the form, the next steps, the map and the questions. German says "Sie". */
export const CONTACT_WORDS = defineWords({
  en: {
    breadcrumb: { home: "Home", page: "Contact" },
    asideLabel: "Other ways to reach us",
    help: {
      eyebrow: "Instant help",
      whatsApp: "WhatsApp",
      whatsAppMessage: "Hello! I'd like to ask about a trek.",
      email: "Email",
      emailSubject: (site: string) => `Question for ${site}`,
    },
    hours: {
      eyebrow: "Office hours, Nepal time",
      winter: (time: string) => `Winter ${time}`,
      timeNote: "Outside these hours? Leave a WhatsApp message. We reply first thing in the morning.",
    },
    office: { eyebrow: "Our office", directions: "Directions in Google Maps" },
    nextSteps: "What happens next",
    map: { heading: "Find us", label: (site: string) => `${site} office` },
    faqHeading: "Before you get in touch",
  },
  de: {
    breadcrumb: { home: "Startseite", page: "Kontakt" },
    asideLabel: "Weitere Wege zu uns",
    help: {
      eyebrow: "Schnelle Hilfe",
      whatsApp: "WhatsApp",
      whatsAppMessage: "Hallo! Ich habe eine Frage zu einem Trek.",
      email: "E-Mail",
      emailSubject: (site: string) => `Frage an ${site}`,
    },
    hours: {
      eyebrow: "Bürozeiten, Ortszeit Nepal",
      winter: (time: string) => `Winter ${time}`,
      timeNote: "Außerhalb dieser Zeiten? Schreiben Sie uns auf WhatsApp. Wir antworten gleich am nächsten Morgen.",
    },
    office: { eyebrow: "Unser Büro", directions: "Route in Google Maps" },
    nextSteps: "So geht es weiter",
    map: { heading: "So finden Sie uns", label: (site: string) => `Büro von ${site}` },
    faqHeading: "Bevor Sie uns schreiben",
  },
});
