import { defineWords } from "@/lib/i18n/words";

/** The footer's own words (the pages' names and the call to plan a trek are the header's, NAV_WORDS). German addresses the visitor as "du". */
export const FOOTER_WORDS = defineWords({
  de: {
    ctaEyebrow: "Bereit für den Khumbu?",
    ctaTitle: "Plane deinen Trek direkt mit unserem Team in Kathmandu.",
    company: "Everest Trek",
    reviews: "Bewertungen",
    guides: "Ratgeber",
    about: "Private Treks zum Everest Base Camp, zu den Gokyo-Seen und auf den Pikey Peak. Dein Termin, dein Tempo, Sherpa-Guides, die im Khumbu zu Hause sind.",
    licensed: "Lizenzierte Agentur in Kathmandu",
    followUs: "Folge uns",
    licence: (number: string) => ` · Lizenz-Nr. ${number}`,
    legal: "Rechtliches",
    toTop: "Nach oben",
  },
  en: {
    ctaEyebrow: "Ready for the Khumbu?",
    ctaTitle: "Plan your trek directly with our team in Kathmandu.",
    company: "Everest Trek",
    reviews: "Reviews",
    guides: "Guides",
    about: "Private treks to Everest Base Camp, the Gokyo Lakes and Pikey Peak. Your dates, your pace, and Sherpa guides who call the Khumbu home.",
    licensed: "Licensed agency in Kathmandu",
    followUs: "Follow us",
    licence: (number: string) => ` · Licence no. ${number}`,
    legal: "Legal",
    toTop: "Back to top",
  },
});
