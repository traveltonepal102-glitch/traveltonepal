import "server-only";

import { PHOTO_COLUMNS, toPhoto } from "@/features/photos/services/photosRepository";
import { listSites } from "@/features/sites/services/sitesRepository";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { WebsiteChange } from "../lib/placementChanges";
import type { Review, ReviewPlacement, ReviewValues, ReviewWebsite } from "../types";

/** Postgres error codes the save can raise. */
const UNIQUE_VIOLATION = "23505";
const FOREIGN_KEY_VIOLATION = "23503";
const NOT_FOUND = "P0002";
const RLS_VIOLATION = "42501";

const REVIEW_COLUMNS = `*, photo:photos!reviews_photo_id_fkey(${PHOTO_COLUMNS}), review_photos(position, photo:photos!review_photos_photo_id_fkey(${PHOTO_COLUMNS})), review_websites(site_id, review_website_treks(trek_id, position))`;

type PlacementRow = { site_id: string; review_website_treks: { trek_id: string; position: number }[] };

/** The websites that show a review, each with its trek pages in the admin's order. */
const toPlacements = (rows: readonly PlacementRow[]): ReviewPlacement[] =>
  rows.map((item) => ({ siteId: item.site_id, trekIds: item.review_website_treks.toSorted((a, b) => a.position - b.position).map((trek) => trek.trek_id) }));

/** Every review in the shared list (all websites'), newest first. Throws when the database can't be read. */
export const listReviews = async (): Promise<Review[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("reviews").select(REVIEW_COLUMNS).order("reviewed_on", { ascending: false });
  if (error) throw new Error(`Could not load reviews: ${error.message}`);
  return data.map((row) => {
    const photos = row.review_photos.toSorted((a, b) => a.position - b.position).flatMap((item) => (item.photo ? [toPhoto(item.photo)] : []));
    return {
      id: row.id,
      updatedAt: row.updated_at,
      addedOn: row.site_id,
      businessSiteId: row.business_site_id,
      source: row.source,
      url: row.url,
      reviewerName: row.reviewer_name,
      reviewerCountry: row.reviewer_country,
      rating: row.rating,
      title: row.title,
      quote: row.quote,
      reviewedOn: row.reviewed_on,
      photoId: row.photo_id,
      photo: row.photo ? toPhoto(row.photo) : null,
      photoIds: photos.map((photo) => photo.id),
      photos,
      websites: toPlacements(row.review_websites),
    };
  });
};

/** Where a saved review was added and where it shows; null when there is no such review. */
export const getReviewPlacement = async (reviewId: string): Promise<{ addedOn: string; websites: ReviewPlacement[] } | null> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("reviews").select("site_id, review_websites(site_id, review_website_treks(trek_id, position))").eq("id", reviewId).maybeSingle();
  if (error) throw new Error(`Could not load review ${reviewId}: ${error.message}`);
  return data && { addedOn: data.site_id, websites: toPlacements(data.review_websites) };
};

/**
 * Every website with its Google business name (null until typed) and its treks a review can be about, A–Z in the
 * website's language (any status: a review of a hidden trek shows as one about the company).
 */
export const listReviewWebsites = async (): Promise<ReviewWebsite[]> => {
  const [supabase, sites] = await Promise.all([createSupabaseServerClient(), listSites()]);
  const [{ data, error }, { data: settings, error: settingsError }] = await Promise.all([
    supabase.from("treks").select("id, site_id, trek_translations(locale, name)"),
    supabase.from("site_review_settings").select("site_id, business_name"),
  ]);
  if (error) throw new Error(`Could not load treks: ${error.message}`);
  if (settingsError) throw new Error(`Could not load the review settings: ${settingsError.message}`);
  return sites.map((site) => ({
    id: site.id,
    name: site.name,
    businessName: settings.find((item) => item.site_id === site.id)?.business_name ?? null,
    treks: data
      .filter((trek) => trek.site_id === site.id)
      .map((trek) => ({ id: trek.id, name: trek.trek_translations.find((text) => text.locale === site.language)?.name ?? "" }))
      .filter((trek) => trek.name)
      .sort((a, b) => a.name.localeCompare(b.name)),
  }));
};

/** What one save sends: the review itself when it is edited here (null: only where it shows), and the websites whose ticks changed. */
export type ReviewSave = {
  reviewId: string | null;
  /** The website a new review is added on. */
  siteId: string;
  review: ReviewValues | null;
  /** Only the websites that changed in the form; the others keep what they have. */
  changes: WebsiteChange[];
};

export type SaveReviewResult =
  | { ok: true; reviewId: string }
  | { ok: false; reason: "duplicate_link" | "missing_link" | "not_found" | "forbidden" | "failed" };

/** Adds (reviewId null) a review, or updates one, with the websites whose ticks changed, in one transaction (save_review). */
export const saveReview = async ({ reviewId, siteId, review, changes }: ReviewSave): Promise<SaveReviewResult> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("save_review", {
    p_review_id: reviewId,
    p_review: review && {
      site_id: siteId,
      business_site_id: review.businessSiteId,
      source: review.source,
      url: review.url,
      reviewer_name: review.reviewerName,
      reviewer_country: review.reviewerCountry,
      rating: review.rating,
      title: review.title,
      quote: review.quote,
      reviewed_on: review.reviewedOn,
      photo_id: review.photoId ?? "",
      photo_ids: review.photoIds,
    },
    p_websites: changes.map((item) => ({ site_id: item.siteId, shown: item.isShown, trek_ids: item.trekIds })),
  });
  if (!error) return { ok: true, reviewId: data };
  if (error.code === UNIQUE_VIOLATION) return { ok: false, reason: "duplicate_link" };
  if (error.code === FOREIGN_KEY_VIOLATION) return { ok: false, reason: "missing_link" };
  if (error.code === NOT_FOUND) return { ok: false, reason: "not_found" };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };
  console.error(`save_review failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};

/** Deletes a review from every website. False: no such review, or not allowed (RLS: Super admins only). */
export const removeReview = async (reviewId: string): Promise<boolean> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("reviews").delete().eq("id", reviewId).select("id");
  if (error) throw new Error(`Could not remove review ${reviewId}: ${error.message}`);
  return data.length > 0;
};
