import { defineWords } from "@/lib/i18n/words";

import type { HomeSectionKey } from "../types";

/**
 * The words of a trek page's frame (the route strip, the trail update, the tabs, the price card, the questions card and
 * the booking band) on the server. Messages that open WhatsApp or email are written in the page's language.
 */
export const TREK_PAGE_WORDS = defineWords({
  en: {
    route: { label: "Villages on the route" },
    trailUpdate: {
      label: "Trail update",
      updated: (day: string) => `Updated ${day}.`,
    },
    tabs: {
      label: "On this page",
      home: "Home",
      gallery: "Gallery",
      sections: {
        intro: "Overview",
        itinerary: "Itinerary",
        route_map: "Map",
        inclusions: "Cost",
        field_guide: "Useful info",
        reviews: "Reviews",
        faq: "FAQ",
      } as Partial<Record<HomeSectionKey, string>>,
    },
    price: {
      label: "Price per person",
      from: "From",
      perPerson: "per person",
      enquire: "Enquire about your dates",
      anyDate: "Private trips run on any date you choose.",
      emailSubject: (trekName: string) => `The ${trekName}`,
      whatsAppMessage: (trekName: string) => `Hello! I'd like to ask about the ${trekName}.`,
    },
    planner: {
      label: "Your trip planner",
      replies: (reply: string) => `Replies ${reply.charAt(0).toLowerCase()}${reply.slice(1)}.`,
    },
    plan: {
      heading: "Tell us your dates. We plan the rest with you.",
      text: (trekName: string) => `Tell us your dates and group size for the ${trekName}. We reply quickly during Nepal office hours.`,
      whatsAppMessage: (trekName: string) => `Hello! I'd like to plan the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      viber: "Message on Viber",
      emailSubject: (trekName: string) => `Planning the ${trekName}`,
      email: "Email us",
    },
    questions: {
      heading: "Do you have a specific question you want to ask us personally?",
      text: "Message us on WhatsApp or send an email. Someone from our team on the trail answers, in plain words and with a clear price.",
      advice: "Prompt 1-to-1 local advice",
      itinerary: "Free itinerary discussion",
      quickReply: (reply: string) => `Quick reply: ${reply.charAt(0).toLowerCase()}${reply.slice(1)}`,
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      viber: "Message on Viber",
      emailSubject: (trekName: string) => `A question about the ${trekName}`,
      email: "Email us directly",
    },
  },
  de: {
    route: { label: "Dörfer an der Route" },
    trailUpdate: {
      label: "Aktuelles vom Trail",
      updated: (day: string) => `Aktualisiert am ${day}.`,
    },
    tabs: {
      label: "Auf dieser Seite",
      home: "Startseite",
      gallery: "Galerie",
      sections: {
        intro: "Überblick",
        itinerary: "Reiseverlauf",
        route_map: "Karte",
        inclusions: "Kosten",
        field_guide: "Wissenswertes",
        reviews: "Bewertungen",
        faq: "FAQ",
      },
    },
    price: {
      label: "Preis pro Person",
      from: "Ab",
      perPerson: "pro Person",
      enquire: "Zu Ihren Reisedaten anfragen",
      anyDate: "Private Treks starten an jedem Tag Ihrer Wahl.",
      emailSubject: (trekName: string) => `Anfrage: ${trekName}`,
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
    },
    planner: {
      label: "Ihr Reiseplaner",
      // The reply time as typed in Pages › Contact (German nouns keep their capital).
      replies: (reply: string) => `Antwortzeit: ${reply}.`,
    },
    plan: {
      heading: "Nennen Sie uns Ihre Reisedaten. Den Rest planen wir gemeinsam mit Ihnen.",
      text: (trekName: string) => `Nennen Sie uns Ihre Reisedaten und Gruppengröße für den ${trekName}. Während der Bürozeiten in Nepal antworten wir schnell.`,
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte den ${trekName} planen.`,
      whatsApp: "Auf WhatsApp schreiben",
      viber: "Auf Viber schreiben",
      emailSubject: (trekName: string) => `Planung: ${trekName}`,
      email: "E-Mail schreiben",
    },
    questions: {
      heading: "Haben Sie eine konkrete Frage, die Sie uns persönlich stellen möchten?",
      text: "Schreiben Sie uns auf WhatsApp oder per E-Mail. Es antwortet jemand aus unserem Team, der den Trail kennt: verständlich und mit einem klaren Preis.",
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
