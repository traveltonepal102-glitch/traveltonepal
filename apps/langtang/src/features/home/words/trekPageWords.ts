import { defineWords } from "@/lib/i18n/words";

import type { HomeSectionKey } from "../types";

/**
 * The words of a trek page's frame (the title block, the tabs, the price card, the questions card and the booking band)
 * on the server. Messages that open WhatsApp or email are written in the page's language. German addresses as "Sie".
 */
export const TREK_PAGE_WORDS = defineWords({
  en: {
    top: {
      home: "Home",
      treks: "Langtang treks",
      seasonOpen: (season: string) => `${season} season open · start on any date you choose`,
      anyDate: "Start on any date you choose",
      maxAltitude: (altitude: string) => `Max altitude: ${altitude}`,
      bestWindow: (season: string) => `Best window: ${season}`,
      route: (route: string) => `Route: ${route}`,
    },
    tabs: {
      label: "On this page",
      sections: { itinerary: "Itinerary", inclusions: "Inclusions", route_map: "Trip map", field_guide: "Useful info", reviews: "Reviews", faq: "FAQ" } as Partial<Record<HomeSectionKey, string>>,
      bookNow: "Book now",
    },
    price: {
      label: "Price and booking",
      expert: "Speak to an expert",
      emailSubject: (trekName: string) => `The ${trekName}`,
      inquireByEmail: "Inquire by email",
      whatsAppMessage: (trekName: string) => `Hello! I'd like to ask about the ${trekName}.`,
    },
    plan: {
      heading: "Plan your Langtang trek with us",
      text: (trekName: string) => `Tell us your dates and group size for the ${trekName}. We reply quickly during Nepal office hours.`,
      whatsAppMessage: (trekName: string) => `Hello! I'd like to plan the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      viber: "Message on Viber",
      emailSubject: (trekName: string) => `Planning the ${trekName}`,
      email: "Email us",
    },
    questions: {
      heading: "Do you have a specific question you want to ask us personally?",
      text: "Message us on WhatsApp or send an email. Either I or my team will answer your questions and make sure all your doubts are cleared.",
      advice: "Prompt 1-to-1 local advice",
      itinerary: "Free itinerary discussion",
      quickReply: (reply: string) => `Quick reply: ${reply}`,
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      viber: "Message on Viber",
      emailSubject: (trekName: string) => `A question about the ${trekName}`,
      email: "Email us directly",
    },
  },
  de: {
    top: {
      home: "Startseite",
      treks: "Langtang-Treks",
      seasonOpen: (season: string) => `Saison ${season} geöffnet · Start an einem Tag Ihrer Wahl`,
      anyDate: "Start an einem Tag Ihrer Wahl",
      maxAltitude: (altitude: string) => `Maximale Höhe: ${altitude}`,
      bestWindow: (season: string) => `Beste Reisezeit: ${season}`,
      route: (route: string) => `Route: ${route}`,
    },
    tabs: {
      label: "Auf dieser Seite",
      sections: { itinerary: "Reiseverlauf", inclusions: "Leistungen", route_map: "Karte", field_guide: "Wissenswertes", reviews: "Bewertungen", faq: "FAQ" },
      bookNow: "Jetzt buchen",
    },
    price: {
      label: "Preis und Buchung",
      expert: "Sprechen Sie mit einem Experten",
      emailSubject: (trekName: string) => `Anfrage: ${trekName}`,
      inquireByEmail: "Per E-Mail anfragen",
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
    },
    plan: {
      heading: "Planen Sie Ihren Langtang-Trek mit uns",
      text: (trekName: string) => `Nennen Sie uns Ihre Reisedaten und Gruppengröße für den ${trekName}. Während der Bürozeiten in Nepal antworten wir schnell.`,
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte den ${trekName} planen.`,
      whatsApp: "Auf WhatsApp schreiben",
      viber: "Auf Viber schreiben",
      emailSubject: (trekName: string) => `Planung: ${trekName}`,
      email: "E-Mail schreiben",
    },
    questions: {
      heading: "Haben Sie eine konkrete Frage, die Sie uns persönlich stellen möchten?",
      text: "Schreiben Sie uns auf WhatsApp oder per E-Mail. Ich oder mein Team beantworten Ihre Fragen und sorgen dafür, dass keine Unklarheiten bleiben.",
      advice: "Schnelle persönliche Beratung vor Ort",
      itinerary: "Kostenlose Besprechung des Reiseverlaufs",
      quickReply: (reply: string) => `Schnelle Antwort: ${reply}`,
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
      whatsApp: "Auf WhatsApp schreiben",
      viber: "Auf Viber schreiben",
      emailSubject: (trekName: string) => `Frage zum ${trekName}`,
      email: "Direkt per E-Mail schreiben",
    },
  },
});
