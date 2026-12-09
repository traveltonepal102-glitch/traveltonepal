import { ADMIN_SECTIONS } from "@/features/shell/navigation";

import type { ReviewValues } from "./types";

export const REVIEWS_PATH = ADMIN_SECTIONS.reviews.href;
/** The list with a review's edit panel open (the panel lives on the list, like Authors). */
export const reviewPath = (reviewId: string) => `${REVIEWS_PATH}?review=${reviewId}`;
export const NEW_REVIEW_PATH = reviewPath("new");

/** What the list says after the panel closed ("?saved=…"). */
export const SAVED_NOTICES = { added: "Review added.", changed: "Review saved.", removed: "Review deleted from every website." } as const;

export type SavedNotice = keyof typeof SAVED_NOTICES;

/** The list after a save or removal, with its note. */
export const reviewsSavedPath = (notice: SavedNotice) => `${REVIEWS_PATH}?saved=${notice}`;

/** Hard limits, the same as the database checks (supabase/migrations/20261027130000_reviews.sql). */
export const REVIEW_LIMITS = {
  url: 500,
  name: 80,
  country: 60,
  title: 120,
  quote: 1500,
  /** Photos posted with the review (the database takes positions 0–9). */
  photos: 10,
  /** A website's Google business name (site_review_settings.business_name). */
  businessName: 120,
} as const;

export const REVIEW_SOURCE_VALUES = ["google", "tripadvisor"] as const;

export const REVIEW_SOURCES: { value: (typeof REVIEW_SOURCE_VALUES)[number]; label: string }[] = [
  { value: "google", label: "Google" },
  { value: "tripadvisor", label: "Tripadvisor" },
];

/** How a website shows its reviews (site_review_settings.style). */
export const REVIEW_STYLE_VALUES = ["site", "google"] as const;

export const REVIEW_STYLES: { value: (typeof REVIEW_STYLE_VALUES)[number]; label: string; hint: string }[] = [
  { value: "site", label: "The website's own style", hint: "In the website's own colours and fonts, as designed for it." },
  { value: "google", label: "Google style", hint: "White cards with Google's stars and “G”, under Google's rating bar, as on Google Maps." },
];

export const STAR_OPTIONS = [5, 4, 3, 2, 1].map((stars) => ({ value: String(stars), label: `${"★".repeat(stars)}${"☆".repeat(5 - stars)}  ${stars} star${stars === 1 ? "" : "s"}` }));

/** A new review: five stars on Google, as most added reviews are; everything else is pasted in. "Review of" starts as the website being worked on. */
export const EMPTY_REVIEW_VALUES: ReviewValues = {
  businessSiteId: "",
  source: "google",
  url: "",
  reviewerName: "",
  reviewerCountry: "",
  rating: 5,
  title: "",
  quote: "",
  reviewedOn: "",
  photoId: null,
  photoIds: [],
};

/** Video reviews Travel To Nepal's home page can show (save_home_review_videos refuses more). */
export const MAX_HOME_REVIEW_VIDEOS = 30;
