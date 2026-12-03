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
    intro: { eyebrow: "The trek" },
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
    highlights: { eyebrow: "Why this valley" },
    suitability: { eyebrow: "Before you book" },
    itinerary: {
      eyebrow: "Step-by-step route",
      customTitle: "Change the route to suit you",
      customText: "Want an extra rest day or a different finish? Every trek is private, so we can change it for your group.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to change the ${trekName} route for my group.`,
      button: "Plan my route",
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
    guides: { eyebrow: "Your local team", certificates: "Certificates: ", languages: "Languages: " },
    inclusions: {
      eyebrow: "One clear price",
      included: "Included in the price",
      excluded: "Not included",
      items: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
    },
    meals: {
      title: "Why meals aren’t in the price",
      reasons: [
        { title: "You eat what you want", text: "Appetite changes with altitude. Order what your body asks for, from dal bhat to soup or porridge." },
        { title: "The money stays in the village", text: "You pay the lodges directly, so all the food money goes to the families who run them." },
        { title: "No package markup", text: "Meal packages are often padded. Here you pay the real menu price for what you eat." },
        { title: "Your dietary needs", text: "Vegetarian, vegan or gluten-free: order on the spot and get food made the way you need it." },
      ],
      budget: "Daily food budget:",
      budgetBefore: "plan on about",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => `${formatUsd(min, "en", currency)}–${max} ${currency} a day`,
      budgetAfter: "for three meals.",
      trailTips: "On the trail",
      teahouseNotes: "In the teahouses",
    },
    months: { eyebrow: "When to go" },
  },
  de: {
    intro: { eyebrow: "Der Trek" },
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
    highlights: { eyebrow: "Warum dieses Tal" },
    suitability: { eyebrow: "Vor der Buchung" },
    itinerary: {
      eyebrow: "Die Route Schritt für Schritt",
      customTitle: "Passen Sie die Route an Ihre Wünsche an",
      customText: "Sie möchten einen zusätzlichen Ruhetag oder ein anderes Ziel? Jeder Trek ist privat, daher können wir ihn für Ihre Gruppe anpassen.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte die Route des ${trekName} für meine Gruppe anpassen.`,
      button: "Meine Route planen",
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
    guides: { eyebrow: "Ihr lokales Team", certificates: "Zertifikate: ", languages: "Sprachen: " },
    inclusions: {
      eyebrow: "Ein klarer Preis",
      included: "Im Preis inbegriffen",
      excluded: "Nicht inbegriffen",
      items: (count: number) => `${count} ${count === 1 ? "Leistung" : "Leistungen"}`,
    },
    meals: {
      title: "Warum Mahlzeiten nicht im Preis enthalten sind",
      reasons: [
        { title: "Sie essen, was Sie möchten", text: "Der Appetit ändert sich mit der Höhe. Bestellen Sie, wonach Ihr Körper verlangt, von Dal Bhat bis Suppe oder Porridge." },
        { title: "Das Geld bleibt im Dorf", text: "Sie bezahlen die Lodges direkt, so geht das gesamte Geld für das Essen an die Familien, die sie führen." },
        { title: "Kein Pauschalaufschlag", text: "Verpflegungspakete sind oft teurer als nötig. Hier zahlen Sie den echten Preis der Speisekarte für das, was Sie essen." },
        { title: "Ihre Ernährungswünsche", text: "Vegetarisch, vegan oder glutenfrei: Bestellen Sie vor Ort und bekommen Sie Ihr Essen so zubereitet, wie Sie es brauchen." },
      ],
      budget: "Tägliches Essensbudget:",
      budgetBefore: "Planen Sie etwa",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => `${formatPriceRange(min, max, "de", currency)} pro Tag`,
      budgetAfter: "für drei Mahlzeiten ein.",
      trailTips: "Unterwegs auf dem Trail",
      teahouseNotes: "In den Teehäusern",
    },
    months: { eyebrow: "Reisezeit" },
  },
});
