import type { Photo } from "@/features/photos/types";

import type { REVIEW_SOURCE_VALUES, REVIEW_STYLE_VALUES } from "./constants";

export type ReviewSource = (typeof REVIEW_SOURCE_VALUES)[number];

/**
 * What the review form edits: the review exactly as published. Shared by every website (2026-12-09): where it shows
 * is `Review.websites`, edited beside it.
 */
export type ReviewValues = {
  /** The website whose Google business it is a review of ("Review of"): its business name labels the card on other websites. */
  businessSiteId: string;
  /** The review site it is on. */
  source: ReviewSource;
  /** The review itself on the review site ("Share review" link). */
  url: string;
  reviewerName: string;
  /** "" when the review site doesn't say (Google doesn't). */
  reviewerCountry: string;
  /** Stars the reviewer gave, 1–5. */
  rating: number;
  /** Tripadvisor reviews have one; Google reviews don't. */
  title: string;
  quote: string;
  /** "YYYY-MM-DD"; "" in a new, empty form. */
  reviewedOn: string;
  /** The reviewer's photo in the photo library; null: the website shows their initial. */
  photoId: string | null;
  /** The photos the reviewer posted with the review, in order (up to REVIEW_LIMITS.photos); shown under the words. */
  photoIds: string[];
};

/** A website that shows a review: always on its home page (about the company), and on the pages of `trekIds` (its own treks, in order). */
export type ReviewPlacement = { siteId: string; trekIds: string[] };

export type Review = ReviewValues & {
  id: string;
  updatedAt: string;
  /** The website it was added on: its photos are from that website's library, and its words are edited there. */
  addedOn: string;
  photo: Photo | null;
  photos: Photo[];
  /** Every website that shows it. */
  websites: ReviewPlacement[];
};

/** A trek a review can be about. */
export type ReviewTrekOption = { id: string; name: string };

/** A website a review can show on, with its treks (A–Z, in the website's language) and its Google business name (null until typed). */
export type ReviewWebsite = { id: string; name: string; businessName: string | null; treks: ReviewTrekOption[] };

/** A website's own business on Google: its name, its reviews page, and the overall rating with the count copied from there (both or neither). */
export type ReviewBusiness = { name: string; url: string; rating: number | null; reviewCount: number | null };

export type ReviewStyle = (typeof REVIEW_STYLE_VALUES)[number];

/** How one website shows its reviews: the cards' look, and its own Google business (null: none; no rating shows). */
export type ReviewSiteSettings = { style: ReviewStyle; business: ReviewBusiness | null };

/** A video review of one of the website's treks (added in the trek editor), for the home page choice (Travel To Nepal). */
export type HomeReviewVideo = {
  id: string;
  youtubeId: string;
  name: string;
  trekName: string;
  cover: Photo | null;
  isOnHome: boolean;
};
