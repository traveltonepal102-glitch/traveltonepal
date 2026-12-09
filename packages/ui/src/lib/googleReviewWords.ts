/** The fixed words of reviews in Google's look, per language (neutral German: right for "Sie" and "du" websites). */
export type GoogleReviewWords = {
  googleReviews: string;
  count: (count: number) => string;
  /** For screen readers: the rating bar's numbers in one sentence. */
  ratingLabel: (rating: string, count: number) => string;
  readAll: string;
  write: string;
  newTab: string;
  stars: (rating: number) => string;
  /** The card's link, for screen readers. */
  readOnLabel: (name: string, site: string) => string;
  readOn: (site: string) => string;
  /** A review of another business than the website's own (its review page's name). */
  reviewOf: (business: string) => string;
};

export const GOOGLE_REVIEW_WORDS = {
  en: {
    googleReviews: "Google Reviews",
    count: (count) => `${count} review${count === 1 ? "" : "s"}`,
    ratingLabel: (rating, count) => `Rated ${rating} out of 5 on Google, from ${count} review${count === 1 ? "" : "s"}`,
    readAll: "See all reviews on Google",
    write: "Write a review",
    newTab: "(opens in a new tab)",
    stars: (rating) => `${rating} out of 5 stars`,
    readOnLabel: (name, site) => `Read ${name}'s review on ${site} (opens in a new tab)`,
    readOn: (site) => `Read on ${site}`,
    reviewOf: (business) => `Review of ${business}`,
  },
  de: {
    googleReviews: "Google-Rezensionen",
    count: (count) => `${count} ${count === 1 ? "Rezension" : "Rezensionen"}`,
    ratingLabel: (rating, count) => `Mit ${rating} von 5 auf Google bewertet, aus ${count} ${count === 1 ? "Rezension" : "Rezensionen"}`,
    readAll: "Alle Rezensionen auf Google",
    write: "Rezension schreiben",
    newTab: "(öffnet in einem neuen Tab)",
    stars: (rating) => `${rating} von 5 Sternen`,
    readOnLabel: (name, site) => `Bewertung von ${name} auf ${site} lesen (öffnet in einem neuen Tab)`,
    readOn: (site) => `Auf ${site} lesen`,
    reviewOf: (business) => `Bewertung für ${business}`,
  },
} satisfies Record<"en" | "de", GoogleReviewWords>;
