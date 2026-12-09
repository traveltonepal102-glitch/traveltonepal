import type { WebReviewRow, WebReviewSettingsRow } from "./database.types";

/** How a website shows its reviews (admin › Reviews, 2026-12-09): its own cards, or Google's look. */
export type ReviewStyle = WebReviewSettingsRow["style"];

/** The website's own review page, with its overall rating there when typed. */
export type OwnReviewProfile = {
  source: "google" | "tripadvisor";
  name: string;
  url: string;
  rating: { value: number; count: number } | null;
};

export type SiteReviewSettings = { style: ReviewStyle; profile: OwnReviewProfile | null };

/** A website without saved settings (or reading before 2026-12-09): its own look, no review page. */
export const DEFAULT_REVIEW_SETTINGS: SiteReviewSettings = { style: "site", profile: null };

/** The settings from web_review_settings' one row, read leniently (anything unknown is the default). */
export const readReviewSettings = (rows: readonly WebReviewSettingsRow[] | null | undefined): SiteReviewSettings => {
  const row = rows?.[0];
  if (!row) return DEFAULT_REVIEW_SETTINGS;
  const style = row.style === "google" ? "google" : "site";
  const hasProfile = Boolean(row.profile_name && row.profile_url?.startsWith("https://"));
  const rating = row.profile_rating !== null && row.profile_review_count !== null ? { value: Number(row.profile_rating), count: row.profile_review_count } : null;
  return {
    style,
    profile: hasProfile ? { source: row.profile_source === "tripadvisor" ? "tripadvisor" : "google", name: row.profile_name ?? "", url: row.profile_url ?? "", rating } : null,
  };
};

/**
 * The rating badge's numbers, as the websites read them before (web_review_ratings): the website's own review page's
 * rating and link; null without a typed rating.
 */
export const ownReviewRating = (settings: SiteReviewSettings): { rating: number; count: number; profileUrl: string; source: OwnReviewProfile["source"] } | null => {
  const profile = settings.profile;
  return profile?.rating ? { rating: profile.rating.value, count: profile.rating.count, profileUrl: profile.url, source: profile.source } : null;
};

/** The business a review is of when it isn't the website's own (its card names it); null for the website's own, or when unknown. */
export const reviewBusinessOf = (row: Pick<WebReviewRow, "profile_name" | "is_own_profile">): string | null =>
  row.is_own_profile === false && row.profile_name ? row.profile_name : null;
