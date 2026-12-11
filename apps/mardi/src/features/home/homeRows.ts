import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { coverImage } from "@ttn/site-data/images";
import { byGuideListOrder, byListPosition } from "@ttn/site-data/listOrder";
import type { WebReviewRow, WebSitePageRow, WebTravelGuideRow } from "@ttn/site-data/database.types";
import { reviewAge } from "@ttn/site-data/reviewAge";
import { ownReviewRating, reviewBusinessOf } from "@ttn/site-data/reviewSettings";
import type { SiteReviewSettings } from "@ttn/site-data/reviewSettings";
import { firstText } from "@ttn/site-data/rowText";

import { formatDay } from "@/lib/format";
import { guideTopicLabel, minReadLabel } from "@/lib/i18n/sharedWords";
import { pagePath } from "@/lib/routes";

import type { HomeGuide, HomeRating, HomeReview, HomeTop } from "./types";
import { ROW_WORDS } from "./words/rowWords";

const REVIEWS_SHOWN = 6;

const textOf = (content: unknown, key: string) => {
  const value = content && typeof content === "object" && key in content ? (content as Record<string, unknown>)[key] : "";
  return typeof value === "string" ? value.trim() : "";
};

/** The top's photo with its own image text from Pages › Home, and its place for the caption chip. */
const toTopPhoto = (row: WebSitePageRow, photosBaseUrl: string) => {
  const photo = coverImage(row, photosBaseUrl, row.heading, textOf(row.content, "photoAlt"));
  return photo && { ...photo, place: row.cover_place?.trim() || undefined };
};

/**
 * The top of the page from its row: `content` holds what only a region website's Home has (read leniently). A blank
 * button label takes this design's, in the page's `language`.
 */
export const toHomeTop = (row: WebSitePageRow, photosBaseUrl: string, language: SiteLanguage): HomeTop => ({
  eyebrow: row.eyebrow.trim(),
  heading: row.heading.trim(),
  intro: row.intro.trim(),
  photo: toTopPhoto(row, photosBaseUrl),
  buttonLabel: textOf(row.content, "buttonLabel") || ROW_WORDS[language].homeButton,
  secondLabel: textOf(row.content, "secondLabel"),
});

/** The newest reviews; "5 months ago" ("vor 5 Monaten") is worked out here, so it stays true while the page is cached. */
export const toHomeReviews = (rows: readonly WebReviewRow[], photosBaseUrl: string, now: Date, language: SiteLanguage): HomeReview[] =>
  rows
    .toSorted((a, b) => b.reviewed_on.localeCompare(a.reviewed_on))
    .slice(0, REVIEWS_SHOWN)
    .map((row) => ({
      id: row.id,
      source: row.source,
      name: row.reviewer_name,
      when: reviewAge(row.reviewed_on, now, language),
      rating: row.rating,
      text: row.quote,
      url: row.url,
      photo: row.photo_id && row.photo_variant_widths?.length
        ? { src: `${photosBaseUrl}/${row.photo_id}`, alt: "", variantWidths: row.photo_variant_widths, fileName: row.photo_file_name ?? undefined, placeholder: row.photo_placeholder ?? undefined }
        : undefined,
      business: reviewBusinessOf(row),
    }));

/**
 * The website's own Google review page's overall rating as typed in the admin (never one worked out from the reviews
 * shown, nor another business's): its words say "on Google", so a Tripadvisor page has none.
 */
export const toHomeRating = (settings: SiteReviewSettings): HomeRating | null => {
  const own = ownReviewRating(settings);
  return own?.source === "google" ? { rating: own.rating, count: own.count, profileUrl: own.profileUrl } : null;
};

/** A guide's card on a page in `language`: its topic, date and reading time in the page's words, its text in its own (`row.locale`). */
const toGuide = (row: WebTravelGuideRow, photosBaseUrl: string, language: SiteLanguage): HomeGuide => ({
  slug: row.slug,
  href: pagePath(row.slug, row.locale),
  mainSlug: row.main_slug,
  language: row.locale,
  title: row.title,
  text: firstText(row.card_text) ?? "",
  topic: row.topic,
  tag: guideTopicLabel(row.topic, language),
  meta: `${formatDay(row.published_on, language)} · ${minReadLabel(row.read_minutes, language)}`,
  author: row.author_name.trim(),
  image: coverImage(row, photosBaseUrl, row.title, row.cover_alt),
  isFeatured: row.is_featured,
  regionSlugs: row.region_slugs,
});

/** Every guide: the ones pinned in the admin's "Order on the website" first, in that order, then the featured one, then the newest. */
export const toAllGuides = (rows: readonly WebTravelGuideRow[], photosBaseUrl: string, language: SiteLanguage): HomeGuide[] =>
  rows.toSorted((a, b) => byListPosition(a.list_position, b.list_position) || Number(b.is_featured) - Number(a.is_featured) || b.published_on.localeCompare(a.published_on)).map((row) => toGuide(row, photosBaseUrl, language));

/** The guides pinned in the admin's "Order on the website", then the newest, whichever is featured: the menu's ten, or every one for the Blogs page. */
export const toLatestGuides = (rows: readonly WebTravelGuideRow[], photosBaseUrl: string, language: SiteLanguage, count = 10): HomeGuide[] =>
  rows.toSorted(byGuideListOrder).slice(0, count).map((row) => toGuide(row, photosBaseUrl, language));

/** How many guides "Read before you go" shows: one large and four beside and under it. */
const SHOWN_GUIDES = 5;

/**
 * The guides a trek page shows: the posts its trek picked, in the admin's order (the trek editor's "Blog posts on this
 * trek's page"), and only those. A pick that isn't published (any more) is left out; with none left, the website's own
 * order (its featured guide, then the newest).
 */
export const toTrekPageGuides = (allGuides: readonly HomeGuide[], pickedSlugs: readonly string[]): HomeGuide[] => {
  // The trek picks guides by their main slug (the same in every language).
  const picked = pickedSlugs.flatMap((slug) => allGuides.filter((guide) => guide.mainSlug === slug));
  return (picked.length > 0 ? picked : allGuides).slice(0, SHOWN_GUIDES);
};
