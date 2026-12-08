import type { SiteCurrency } from "@ttn/config/siteLanguage";

import { formatPriceRange, formatUsd } from "@/lib/format";
import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's sections on the server (introduction, story, questions band, highlights, suitability,
 * itinerary and its days, altitude chart, guides, inclusions and meals, best months). Messages that open WhatsApp or
 * email are written in the page's language. German addresses the visitor as "Sie".
 */
export const SECTION_WORDS = defineWords({
  en: {
    intro: { eyebrow: "Overview" },
    founder: { eyebrow: "Our roots", title: "Our story", link: "Read our story" },
    consultation: {
      title: "Any questions you want to ask us personally?",
      text: "Message us on WhatsApp or by email, and someone from our team answers you personally.",
      whatsAppMessage: (trekName: string) => `Hello! I have a question about the ${trekName}.`,
      whatsApp: "Chat on WhatsApp",
      emailSubject: (trekName: string) => `A question about the ${trekName}`,
      email: "Email us",
      promises: ["One-to-one local advice", "Free itinerary discussion", "Fast reply on WhatsApp"],
    },
    highlights: { eyebrow: "Highlights" },
    suitability: {
      eyebrow: "Before you book",
      difficulty: "Difficulty",
      showAll: (count: number) => `Show all ${count} points`,
      showLess: "Show less",
    },
    itinerary: {
      eyebrow: "Step-by-step route",
      customTitle: "Change the route to suit you",
      customText: "Want an extra rest day or a different finish? Every trek is private, so we can change it for your group.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to change the ${trekName} route for my group.`,
      button: "Plan my route",
      facts: "Trek facts",
    },
    day: {
      badge: "Day",
      title: (number: number, title: string) => `Day ${number}: ${title}`,
      highPoint: "High point",
      highestOfTrek: "Highest point of the trek",
      dayOf: (number: number, count: number) => `Day ${number} of ${count}`,
      highest: (altitude: string) => `Highest ${altitude}`,
      night: (altitude: string) => `Night ${altitude}`,
    },
    altitudeChart: {
      title: "Altitude by day",
      highest: (altitude: string, place: string, day: number) => `Highest: ${altitude}, ${place} (day ${day})`,
      day: "Day",
      place: "Place",
      altitude: "Altitude",
      highestPoint: ", the highest point",
    },
    guides: { eyebrow: "Your guide" },
    inclusions: { eyebrow: "What you pay for", included: "What’s covered", excluded: "Not included" },
    meals: {
      title: "Meals on the trail",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => `${formatUsd(min, "en", currency)}–${max}`,
      perDay: "a day",
      moreNotes: "Read more about teahouse food",
      lessNotes: "Read less",
    },
    months: { eyebrow: "Best months" },
  },
  de: {
    intro: { eyebrow: "Überblick" },
    founder: { eyebrow: "Unsere Wurzeln", title: "Unsere Geschichte", link: "Unsere Geschichte lesen" },
    consultation: {
      title: "Haben Sie Fragen, die Sie uns persönlich stellen möchten?",
      text: "Schreiben Sie uns auf WhatsApp oder per E-Mail, und jemand aus unserem Team antwortet Ihnen persönlich.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich habe eine Frage zum ${trekName}.`,
      whatsApp: "Auf WhatsApp schreiben",
      emailSubject: (trekName: string) => `Frage zum ${trekName}`,
      email: "E-Mail schreiben",
      promises: ["Persönliche Beratung vor Ort", "Kostenlose Besprechung des Reiseverlaufs", "Schnelle Antwort auf WhatsApp"],
    },
    highlights: { eyebrow: "Höhepunkte" },
    suitability: {
      eyebrow: "Vor der Buchung",
      difficulty: "Schwierigkeit",
      showAll: (count: number) => `Alle ${count} Punkte anzeigen`,
      showLess: "Weniger anzeigen",
    },
    itinerary: {
      eyebrow: "Die Route Schritt für Schritt",
      customTitle: "Passen Sie die Route an Ihre Wünsche an",
      customText: "Sie möchten einen zusätzlichen Ruhetag oder ein anderes Ziel? Jeder Trek ist privat, daher können wir ihn für Ihre Gruppe anpassen.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte die Route des ${trekName} für meine Gruppe anpassen.`,
      button: "Meine Route planen",
      facts: "Fakten zum Trek",
    },
    day: {
      badge: "Tag",
      title: (number: number, title: string) => `Tag ${number}: ${title}`,
      highPoint: "Höchster Punkt",
      highestOfTrek: "Höchster Punkt des Treks",
      dayOf: (number: number, count: number) => `Tag ${number} von ${count}`,
      highest: (altitude: string) => `Höchster Punkt ${altitude}`,
      night: (altitude: string) => `Nacht auf ${altitude}`,
    },
    altitudeChart: {
      title: "Höhe pro Tag",
      highest: (altitude: string, place: string, day: number) => `Höchster Punkt: ${altitude}, ${place} (Tag ${day})`,
      day: "Tag",
      place: "Ort",
      altitude: "Höhe",
      highestPoint: ", der höchste Punkt",
    },
    guides: { eyebrow: "Ihr Guide" },
    inclusions: { eyebrow: "Was Sie bezahlen", included: "Im Preis inbegriffen", excluded: "Nicht inbegriffen" },
    meals: {
      title: "Essen unterwegs",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => formatPriceRange(min, max, "de", currency),
      perDay: "pro Tag",
      moreNotes: "Mehr über das Essen in den Teehäusern",
      lessNotes: "Weniger anzeigen",
    },
    months: { eyebrow: "Beste Monate" },
  },
});
