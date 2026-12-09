import type { SiteImageSource } from "@/lib/images";

/** The review site's name as visitors see it. */
export type ReviewSource = "Google" | "Tripadvisor";

/** A real review the admin chose to show, copied word for word; it links to the original (TRD). */
export type Review = {
  id: string;
  /** The trek pages that show this review too (main slugs, the first one named on its card); [] for none. */
  trekSlugs: string[];
  /** The reviewer's own headline, when the review site has one. */
  title?: string;
  /** Stars the reviewer gave (1–5), exactly as published. */
  rating?: 1 | 2 | 3 | 4 | 5;
  quote: string;
  name: string;
  /** "" when the review site doesn't say (Google doesn't). */
  country: string;
  /** The first trek it is shown with (trekSlugs[0]), while that trek is published. */
  trekName?: string;
  source: ReviewSource;
  /** The review itself on the review site, used as the quote's `cite`. */
  url: string;
  /** When it was written, the way Google says it, e.g. "5 months ago". */
  age: string;
  /** The reviewer's photo; without one, the card shows their initial. */
  photo?: SiteImageSource;
  /** The photos the reviewer posted with the review (the admin's "Photos from the review"), in order; [] for none. */
  photos: SiteImageSource[];
  /** The business it is a review of, when not this website's own (reviews are shared): its card names it. */
  business: string | null;
};

/** The overall rating on the website's own review page (admin › Reviews). */
export type RatingSummary = {
  rating: number;
  count: number;
  source: ReviewSource;
  /** The review page with all the reviews. */
  url: string;
};
