import type { WebTrekGuideRow } from "@ttn/site-data/database.types";

import { defineWords } from "@/lib/i18n/words";

/**
 * The words the home page's row mappers write (the trek's facts, the headings a blank trek editor field falls back to,
 * the guides' badges, the adventures' defaults, the top's button). German addresses the visitor as "Sie".
 */
export const ROW_WORDS = defineWords({
  en: {
    facts: {
      duration: "Duration",
      difficulty: "Difficulty",
      highestPoint: "Highest point",
      startFinish: "Start and finish",
      distance: "Total distance",
      walking: "Walking each day",
      stay: "Stay",
      transport: "Transport",
      guideRatio: "Guide to trekkers",
      bestSeason: "Best season",
    },
    /** 177.5 → "177.5 km" ("177,5 km"). */
    distance: (km: number) => `${km} km`,
    headings: {
      intro: (shortName: string) => `About the ${shortName}`,
      highlights: "What you’ll remember",
      suitability: (shortName: string) => `Is the ${shortName} for you?`,
      /** The number of days before the trek editor's heading (or this default). */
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
    /** "local" names the trek's region ("Manaslu local"). */
    guideBadges: {
      local: (region: string) => `${region} local`,
      culture: "Culture guide",
      solo: "Solo trekkers",
      rescue: "Rescue trained",
      family: "Family treks",
      photo: "Photography",
    } satisfies Record<WebTrekGuideRow["badge"], string | ((region: string) => string)>,
    experience: (years: number) => `${years}+ years guiding`,
    adventures: {
      eyebrow: "Beyond the trail",
      heading: "More to do in Nepal",
      askTitle: "Have your own idea?",
      askText: "Tell us what you would like to do and we plan it with you.",
    },
    homeButton: "Plan my trek on WhatsApp",
  },
  de: {
    facts: {
      duration: "Dauer",
      difficulty: "Schwierigkeit",
      highestPoint: "Höchster Punkt",
      startFinish: "Start und Ziel",
      distance: "Gesamtstrecke",
      walking: "Gehzeit pro Tag",
      stay: "Unterkunft",
      transport: "Transport",
      guideRatio: "Guide pro Trekker",
      bestSeason: "Beste Reisezeit",
    },
    distance: (km: number) => `${String(km).replace(".", ",")} km`,
    headings: {
      intro: (shortName: string) => `${shortName} im Überblick`,
      highlights: "Was Ihnen in Erinnerung bleibt",
      suitability: (shortName: string) => `Ist der ${shortName} das Richtige für Sie?`,
      itinerary: (days: number, heading: string) => `${days}-Tage-${heading}`,
      itineraryDefault: "Reiseverlauf Tag für Tag",
      pricing: "Preise für Ihre Gruppe",
      guides: "Lernen Sie Ihren Trekking-Guide kennen",
      inclusions: "Im Preis enthalten",
      months: (shortName: string) => `Beste Reisemonate für den ${shortName}`,
      packing: "Packliste",
      faq: (shortName: string) => `Fragen zum ${shortName}`,
      routeMap: (shortName: string) => `Routenkarte ${shortName}`,
      fieldGuide: (trekName: string) => `${trekName}: beste Reisezeit, Versorgung und Sicherheit`,
    },
    guideBadges: {
      local: (region: string) => `Aus der Region ${region}`,
      culture: "Kulturguide",
      solo: "Für Alleinreisende",
      rescue: "Rettungsausbildung",
      family: "Familientreks",
      photo: "Fotografie",
    },
    experience: (years: number) => `${years}+ Jahre als Guide`,
    adventures: {
      eyebrow: "Abseits des Trails",
      heading: "Mehr erleben in Nepal",
      askTitle: "Sie haben eine eigene Idee?",
      askText: "Erzählen Sie uns, was Sie unternehmen möchten, und wir planen es gemeinsam mit Ihnen.",
    },
    homeButton: "Meinen Trek auf WhatsApp planen",
  },
});
