import type { WebTrekGuideRow } from "@ttn/site-data/database.types";

import { defineWords } from "@/lib/i18n/words";

/**
 * The words the home page's row mappers write (the trek's facts, the headings a blank trek editor field falls back to,
 * the guides' badges, the adventures' defaults, the top's button). German, the main language, says "du".
 */
export const ROW_WORDS = defineWords({
  de: {
    facts: {
      duration: "Dauer",
      difficulty: "Schwierigkeit",
      highestPoint: "Höchster Punkt",
      distance: "Strecke",
      startFinish: "Start/Ziel",
      walking: "Gehzeit pro Tag",
      stay: "Unterkunft",
      transport: "Transport",
      guideRatio: "Betreuungsschlüssel",
      bestSeason: "Beste Reisezeit",
    },
    headings: {
      intro: (shortName: string) => `${shortName} im Überblick`,
      highlights: "Was dir in Erinnerung bleibt",
      suitability: (shortName: string) => `Ist der ${shortName} das Richtige für dich?`,
      itinerary: "Reiseverlauf Tag für Tag",
      pricing: "Preise für deine Gruppe",
      guides: "Lerne deinen Guide kennen",
      inclusions: "Im Preis enthalten",
      months: (shortName: string) => `Beste Reisemonate für den ${shortName}`,
      packing: "Packliste",
      faq: (shortName: string) => `Fragen zum ${shortName}`,
      routeMap: (shortName: string) => `Routenkarte ${shortName}`,
      fieldGuide: (trekName: string) => `${trekName}: beste Reisezeit, Versorgung und Sicherheit`,
    },
    /** "local" names the trek's region, without the word "Region" ("aus der Region Everest"). */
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
      askTitle: "Du hast eine eigene Idee?",
      askText: "Erzähl uns, was du erleben möchtest – wir planen es gemeinsam mit dir.",
    },
    homeButton: "Trek per WhatsApp planen",
  },
  en: {
    facts: {
      duration: "Duration",
      difficulty: "Difficulty",
      highestPoint: "Highest point",
      distance: "Distance",
      startFinish: "Start and finish",
      walking: "Walking each day",
      stay: "Stay",
      transport: "Transport",
      guideRatio: "Guide to trekkers",
      bestSeason: "Best season",
    },
    headings: {
      intro: (shortName: string) => `About the ${shortName}`,
      highlights: "What you’ll remember",
      suitability: (shortName: string) => `Is the ${shortName} for you?`,
      itinerary: "Day-by-day itinerary",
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
