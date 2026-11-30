import type { SiteCurrency } from "@ttn/config/siteLanguage";

import { formatPriceRange, formatUsd } from "@/lib/format";
import { defineWords } from "@/lib/i18n/words";

/**
 * The words of the trek's sections in the left column on the server (overview, itinerary and its days, the change
 * offer, cost breakdown and meals, route map, "Useful information" and its topics, the request form). Messages that
 * open WhatsApp are written in the page's language. German addresses the visitor as "Sie".
 */
export const SECTION_WORDS = defineWords({
  en: {
    intro: { more: "Read full overview" },
    itinerary: { days: "Day by day" },
    glance: {
      title: "Itinerary at a glance",
      label: "Itinerary at a glance, scrolls sideways",
      columns: ["Day", "Route", "Altitude", "Walking", "Night"],
    },
    day: { title: (number: number, title: string) => `Day ${number}: ${title}` },
    consultation: {
      title: "Want to change the itinerary?",
      text: "Every trek is private: add a rest day, slow the pace or join another trek. We plan it with you.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to change the itinerary of the ${trekName}.`,
      button: "Customize my trek",
    },
    inclusions: { included: "What’s included", excluded: "What’s not included" },
    meals: {
      title: "Meals on the trek",
      budget: "Daily food budget:",
      budgetBefore: "plan on about",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => `${formatUsd(min, "en", currency)}–${formatUsd(max, "en", currency)} a day`,
      budgetAfter: "for three meals.",
      tips: "Food on the trail and in the teahouses",
      trailTips: "On the trail",
      teahouseNotes: "In the teahouses",
    },
    routeMap: {
      open: "Open in Google Maps",
      trailMap: (trekName: string) => `Google map of the ${trekName} trail`,
      areaMap: (trekName: string) => `Google map of the ${trekName} area`,
      pdf: "Download PDF map",
      gpx: "GPS track (GPX)",
    },
    useful: "Useful information",
    suitability: {
      difficulty: "Difficulty: ",
      grade: (difficulty: string, grade: number, grades: number) => (difficulty ? `${difficulty} · grade ${grade} of ${grades}` : `Grade ${grade} of ${grades}`),
    },
    fieldGuide: { note: "Good to know" },
    packing: { groups: "Packing groups", items: (count: number): string => (count === 1 ? "item" : "items") },
    request: {
      title: (trekName: string) => `Book your ${trekName}`,
      points: ["Direct local prices, no middlemen", "Your request is written for you"],
    },
  },
  de: {
    intro: { more: "Ganze Übersicht lesen" },
    itinerary: { days: "Tag für Tag" },
    glance: {
      title: "Reiseverlauf auf einen Blick",
      label: "Reiseverlauf auf einen Blick, seitlich scrollbar",
      columns: ["Tag", "Route", "Höhe", "Gehzeit", "Übernachtung"],
    },
    day: { title: (number: number, title: string) => `Tag ${number}: ${title}` },
    consultation: {
      title: "Möchten Sie den Reiseverlauf ändern?",
      text: "Jeder Trek ist privat: Legen Sie einen Ruhetag ein, gehen Sie langsamer oder verbinden Sie ihn mit einem anderen Trek. Wir planen ihn gemeinsam mit Ihnen.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte den Reiseverlauf des ${trekName} ändern.`,
      button: "Meinen Trek anpassen",
    },
    inclusions: { included: "Im Preis enthalten", excluded: "Nicht im Preis enthalten" },
    meals: {
      title: "Mahlzeiten auf dem Trek",
      budget: "Tägliches Essensbudget:",
      budgetBefore: "Planen Sie etwa",
      budgetAmount: (min: number, max: number, currency: SiteCurrency) => `${formatPriceRange(min, max, "de", currency)} pro Tag`,
      budgetAfter: "für drei Mahlzeiten ein.",
      tips: "Essen auf dem Trail und in den Teehäusern",
      trailTips: "Unterwegs auf dem Trail",
      teahouseNotes: "In den Teehäusern",
    },
    routeMap: {
      open: "In Google Maps öffnen",
      trailMap: (trekName: string) => `Google-Karte der Route: ${trekName}`,
      areaMap: (trekName: string) => `Google-Karte der Umgebung: ${trekName}`,
      pdf: "PDF-Karte herunterladen",
      gpx: "GPS-Track (GPX)",
    },
    useful: "Nützliche Informationen",
    suitability: {
      difficulty: "Schwierigkeit: ",
      grade: (difficulty: string, grade: number, grades: number) => (difficulty ? `${difficulty} · Stufe ${grade} von ${grades}` : `Stufe ${grade} von ${grades}`),
    },
    fieldGuide: { note: "Gut zu wissen" },
    packing: { groups: "Gruppen der Packliste", items: (count: number) => (count === 1 ? "Gegenstand" : "Gegenstände") },
    request: {
      title: (trekName: string) => `Buchen Sie Ihren ${trekName}`,
      points: ["Direkte lokale Preise, ohne Zwischenhändler", "Ihre Anfrage wird für Sie formuliert"],
    },
  },
});
