import { defineWords } from "@/lib/i18n/words";

/** "4.9" / "4,9": a rating as the language writes it. */
const germanNumber = (value: number | string) => String(value).replace(".", ",");

/**
 * The words of what shows the company can be trusted, on the server: the reviews section, a review card, the stars
 * and the licences from Site settings. German addresses the visitor as "Sie".
 */
export const TRUST_WORDS = defineWords({
  en: {
    reviews: {
      title: "Reviews",
      readAll: "Read all on Google",
      rating: (rating: number) => rating.toFixed(1),
      count: (count: number) => `· ${count} reviews on Google`,
      copied: (isAllGoogle: boolean) => `Every review here is copied word for word from ${isAllGoogle ? "Google" : "the review sites"}.`,
      write: "Write a review",
    },
    review: {
      site: (site: string) => `${site} review`,
      readWhole: (name: string) => `: read the whole review by ${name}`,
    },
    stars: (rating: number, stars: number) => `${rating} out of ${stars} stars`,
    credentials: {
      title: "Licences and registration",
      registration: "Tourism registration",
      licence: "Tourism licence",
      pan: "Tax number (PAN)",
      memberships: "Memberships",
      founded: "Founded",
      certificate: "Registration certificate",
      viewCertificate: "View the certificate",
    },
    quote: (quote: string) => `“${quote}”`,
  },
  de: {
    reviews: {
      title: "Bewertungen",
      readAll: "Alle auf Google lesen",
      rating: (rating: number) => germanNumber(rating.toFixed(1)),
      count: (count: number) => `· ${count} Bewertungen auf Google`,
      copied: (isAllGoogle: boolean) => `Jede Bewertung hier ist wortgetreu ${isAllGoogle ? "von Google" : "von den Bewertungsportalen"} übernommen.`,
      write: "Bewertung schreiben",
    },
    review: {
      site: (site: string) => `${site}-Bewertung`,
      readWhole: (name: string) => `: die ganze Bewertung von ${name} lesen`,
    },
    stars: (rating: number, stars: number) => `${germanNumber(rating)} von ${stars} Sternen`,
    credentials: {
      title: "Lizenzen und Registrierung",
      registration: "Registrierung im Tourismus",
      licence: "Tourismuslizenz",
      pan: "Steuernummer (PAN)",
      memberships: "Mitgliedschaften",
      founded: "Gegründet",
      certificate: "Registrierungsurkunde",
      viewCertificate: "Urkunde ansehen",
    },
    quote: (quote: string) => `„${quote}“`,
  },
});
