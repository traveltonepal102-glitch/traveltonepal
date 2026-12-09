import { readReviewPhotos } from "@ttn/site-data/reviewPhotos";
import { ownReviewRating, reviewBusinessOf } from "@ttn/site-data/reviewSettings";
import type { SiteReviewSettings } from "@ttn/site-data/reviewSettings";

import { coverImage } from "@/lib/images";
import type { WebReviewRow } from "@/lib/supabase/database.types";

import { reviewAge } from "./reviewAge";
import type { RatingSummary, Review, ReviewSource } from "./types";

const SOURCE_LABELS: Record<WebReviewRow["source"], ReviewSource> = { google: "Google", tripadvisor: "Tripadvisor" };

const isStars = (value: number): value is NonNullable<Review["rating"]> => Number.isInteger(value) && value >= 1 && value <= 5;

/** The reviewer's photo, as a library photo of the sizes the website has. */
const reviewerPhoto = (row: WebReviewRow, photosBaseUrl: string) =>
  coverImage(
    {
      cover_id: row.photo_id,
      cover_width: null,
      cover_height: null,
      cover_variant_widths: row.photo_variant_widths,
      cover_file_name: row.photo_file_name,
      cover_placeholder: row.photo_placeholder,
      cover_place: null,
    },
    photosBaseUrl,
    row.reviewer_name,
    row.reviewer_name.trim(),
  );

/** Every trek page that shows the review (a database before 2026-12-09 sends only the first). */
const trekSlugsOf = (row: WebReviewRow): string[] => row.trek_slugs ?? (row.trek_slug ? [row.trek_slug] : []);

/** A web_reviews row as the review cards show it (its age as of `now`); blank optional texts are left out. */
export const toReview = (row: WebReviewRow, photosBaseUrl: string, now: Date): Review => ({
  id: row.id,
  trekSlugs: trekSlugsOf(row),
  title: row.title.trim() || undefined,
  rating: isStars(row.rating) ? row.rating : undefined,
  quote: row.quote.trim(),
  name: row.reviewer_name.trim(),
  country: row.reviewer_country.trim(),
  trekName: row.trek_name?.trim() || undefined,
  source: SOURCE_LABELS[row.source],
  url: row.url,
  age: reviewAge(row.reviewed_on, now),
  photo: reviewerPhoto(row, photosBaseUrl),
  photos: readReviewPhotos(row.photos, photosBaseUrl, row.reviewer_name.trim()),
  business: reviewBusinessOf(row),
});

/** The reviews, newest first. */
export const toPublishedReviews = (rows: readonly WebReviewRow[], photosBaseUrl: string, now: Date): Review[] =>
  [...rows].sort((a, b) => b.reviewed_on.localeCompare(a.reviewed_on)).map((row) => toReview(row, photosBaseUrl, now));

/** The website's own review page's overall rating, as typed in the admin; null without one (never another business's). */
export const toRatingSummary = (settings: SiteReviewSettings): RatingSummary | null => {
  const own = ownReviewRating(settings);
  return own ? { rating: own.rating, count: own.count, source: SOURCE_LABELS[own.source], url: own.profileUrl } : null;
};

/** The reviews shown on one trek's page; a review shown with several treks names its first one only on that trek's page. */
export const reviewsForTrek = (reviews: readonly Review[], trekSlug: string): Review[] =>
  reviews
    .filter((review) => review.trekSlugs.includes(trekSlug))
    .map((review) => (review.trekSlugs[0] === trekSlug ? review : { ...review, trekName: undefined }));

/** The line under a reviewer's name, e.g. "Germany · Langtang Valley Trek" (blank parts left out). */
export const reviewMeta = (review: Pick<Review, "country" | "trekName">) => [review.country, review.trekName].filter(Boolean).join(" · ");
