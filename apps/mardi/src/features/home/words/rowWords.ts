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
      maxAltitude: "Max altitude",
      startFinish: "Start and finish",
      accommodation: "Accommodation",
      transport: "Transport",
      guideRatio: "Guide to trekkers",
      bestSeason: "Best season",
      distance: "Distance",
      protectedArea: "Protected area",
    },
    /** "Moderate · grade 3 of 5". */
    grade: (difficulty: string, grade: number) => `${difficulty} · grade ${grade} of 5`,
    kilometres: (km: number) => `${km} km`,
    headings: {
      intro: "Trip overview",
      highlights: "What you’ll remember",
      suitability: (shortName: string) => `Is the ${shortName} for you?`,
      /** The number of days before the trek editor's heading (or this default). */
      itinerary: (days: number, heading: string) => `${days}-day ${heading}`,
      itineraryDefault: "day-by-day itinerary",
      pricing: "Prices for your group",
      guides: "Meet your trek guide",
      inclusions: "What’s included",
      months: "Dates and availability",
      packing: "Packing list",
      faq: (shortName: string) => `Questions about the ${shortName}`,
      routeMap: (shortName: string) => `${shortName} route map`,
      fieldGuide: (trekName: string) => `${trekName} guide: best season, facilities and safety`,
    },
    /** "local" names the trek's region ("Annapurna local"). */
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
    homeButton: "Plan my trek",
  },
  de: {
    facts: {
      duration: "Dauer",
      difficulty: "Schwierigkeit",
      maxAltitude: "Maximale Höhe",
      startFinish: "Start und Ziel",
      accommodation: "Unterkunft",
      transport: "Transport",
      guideRatio: "Guide pro Trekker",
      bestSeason: "Beste Reisezeit",
      distance: "Strecke",
      protectedArea: "Schutzgebiet",
    },
    grade: (difficulty: string, grade: number) => `${difficulty} · Grad ${grade} von 5`,
    kilometres: (km: number) => `${String(km).replace(".", ",")} km`,
    headings: {
      intro: "Reiseüberblick",
      highlights: "Was Ihnen in Erinnerung bleibt",
      suitability: (shortName: string) => `Ist der ${shortName} das Richtige für Sie?`,
      itinerary: (days: number, heading: string) => `${days}-Tage-${heading}`,
      itineraryDefault: "Reiseverlauf Tag für Tag",
      pricing: "Preise für Ihre Gruppe",
      guides: "Lernen Sie Ihren Trekking-Guide kennen",
      inclusions: "Im Preis enthalten",
      months: "Termine und Verfügbarkeit",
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
    homeButton: "Meinen Trek planen",
  },
});
