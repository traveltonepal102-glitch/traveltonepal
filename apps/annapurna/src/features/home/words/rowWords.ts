import type { WebTravelGuideRow, WebTrekGuideRow, WebTrekRow } from "@ttn/site-data/database.types";

import { defineWords } from "@/lib/i18n/words";

/**
 * The words the home page's row mappers write (the trek's facts, the headings a blank trek editor field falls back to,
 * the guides' badges, the adventures' defaults, the top's button, a guide's topic and a trek's difficulty). German, the
 * main language, addresses the visitor as "Sie".
 */
export const ROW_WORDS = defineWords({
  de: {
    facts: {
      duration: "Dauer",
      difficulty: "Schwierigkeit",
      highestPoint: "Höchster Punkt",
      startFinish: "Start/Ziel",
      distance: "Strecke",
      walking: "Gehzeit pro Tag",
      stay: "Unterkunft",
      transport: "Transport",
      guideRatio: "Betreuungsschlüssel",
      bestSeason: "Beste Reisezeit",
    },
    /** 160 → "160 km". */
    distance: (km: number) => `${km} km`,
    difficulty: { easy: "Leicht", moderate: "Mittel", challenging: "Anspruchsvoll", strenuous: "Sehr anspruchsvoll" } as Record<WebTrekRow["difficulty"], string>,
    topics: { planning: "Planung", "best-time": "Beste Reisezeit", health: "Gesundheit und Sicherheit", gear: "Ausrüstung und Packliste" } as Record<WebTravelGuideRow["topic"], string>,
    minRead: (minutes: number) => `${minutes} Min. Lesezeit`,
    headings: {
      intro: (shortName: string) => `${shortName} im Überblick`,
      highlights: "Was Ihnen in Erinnerung bleibt",
      suitability: (shortName: string) => `Ist der ${shortName} das Richtige für Sie?`,
      /** The number of days before the trek editor's heading (or this default). */
      itinerary: (days: number, heading: string) => `${days}-Tage-${heading}`,
      itineraryDefault: "Reiseverlauf Tag für Tag",
      pricing: "Preise für Ihre Gruppe",
      guides: "Lernen Sie Ihren Guide kennen",
      inclusions: "Im Preis enthalten",
      months: (shortName: string) => `Beste Reisemonate für den ${shortName}`,
      packing: "Packliste",
      faq: (shortName: string) => `Fragen zum ${shortName}`,
      routeMap: (shortName: string) => `Routenkarte ${shortName}`,
      fieldGuide: (trekName: string) => `${trekName}: beste Reisezeit, Versorgung und Sicherheit`,
    },
    /** "local" names the trek's region ("aus der Region Annapurna"). */
    guideBadges: {
      local: (region: string) => `aus der Region ${region}`,
      culture: "Kulturguide",
      solo: "Für Alleinreisende",
      rescue: "Rettungsausbildung",
      family: "Familientreks",
      photo: "Fotografie",
    } satisfies Record<WebTrekGuideRow["badge"], string | ((region: string) => string)>,
    experience: (years: number) => `${years}+ Jahre als Guide`,
    adventures: {
      eyebrow: "Mehr als Trekking",
      heading: "Noch mehr erleben in Nepal",
      askTitle: "Sie haben eine eigene Idee?",
      askText: "Erzählen Sie uns, was Sie erleben möchten – wir planen es gemeinsam mit Ihnen.",
    },
    homeButton: "Trek per WhatsApp planen",
  },
  en: {
    facts: {
      duration: "Duration",
      difficulty: "Difficulty",
      highestPoint: "Highest point",
      startFinish: "Start and finish",
      distance: "Distance",
      walking: "Walking each day",
      stay: "Stay",
      transport: "Transport",
      guideRatio: "Guide to trekkers",
      bestSeason: "Best season",
    },
    distance: (km: number) => `${km} km`,
    difficulty: { easy: "Easy", moderate: "Moderate", challenging: "Challenging", strenuous: "Strenuous" },
    topics: { planning: "Planning", "best-time": "Best time to trek", health: "Health and safety", gear: "Gear and packing" },
    minRead: (minutes: number) => `${minutes} min read`,
    headings: {
      intro: (shortName: string) => `About the ${shortName}`,
      highlights: "What you’ll remember",
      suitability: (shortName: string) => `Is the ${shortName} for you?`,
      itinerary: (days: number, heading: string) => `${days}-day ${heading}`,
      itineraryDefault: "day-by-day itinerary",
      pricing: "Prices for your group",
      guides: "Meet your trek guide",
      inclusions: "What’s included",
      months: (shortName: string) => `Best months for the ${shortName}`,
      packing: "Packing list",
      faq: (shortName: string) => `Questions about the ${shortName}`,
      routeMap: (shortName: string) => `${shortName} route map`,
      fieldGuide: (trekName: string) => `${trekName} guide: best season, facilities and safety`,
    },
    guideBadges: {
      local: (region: string) => `${region} local`,
      culture: "Culture guide",
      solo: "Solo trekkers",
      rescue: "Rescue trained",
      family: "Family treks",
      photo: "Photography",
    },
    experience: (years: number) => `${years}+ years guiding`,
    adventures: {
      eyebrow: "Beyond the trail",
      heading: "More to do in Nepal",
      askTitle: "Have your own idea?",
      askText: "Tell us what you would like to do and we plan it with you.",
    },
    homeButton: "Plan my trek on WhatsApp",
  },
});
