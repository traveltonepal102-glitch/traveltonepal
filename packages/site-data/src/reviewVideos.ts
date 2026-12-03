import type { WebTrekReviewVideoRow } from "./database.types";
import { coverImage } from "./images";
import type { SiteImageSource } from "./images";

/**
 * A trek's video review as the websites show it (web_trek_review_videos): the YouTube video, the cover the admin
 * picked (all a visitor sees until YouTube is allowed), and the trekker's own words, never translated.
 */
export type ReviewVideo = {
  id: string;
  youtubeId: string;
  /** The video's title from the library, for the player's accessible name. */
  title: string;
  cover: SiteImageSource;
  name: string;
  country: string | null;
  quote: string | null;
  /** The trek's main address (references between pages are the main slug). */
  trekSlug: string;
  /** The trek's name in the page's language, else in another language it is published in. */
  trekName: string;
  trekHasPage: boolean;
};

const textOrNull = (value: string | null) => value?.trim() || null;

/** The trek's name in `language`, else in another language it has (only a trek published in one language lacks it). */
const trekNameIn = (names: Record<string, string> | null, language: string) => names?.[language] || Object.values(names ?? {})[0] || "";

const toReviewVideo = (row: WebTrekReviewVideoRow, photosBaseUrl: string, language: string): ReviewVideo | null => {
  const trekName = trekNameIn(row.trek_names, language);
  const cover = coverImage(row, photosBaseUrl, `${row.reviewer_name}, ${trekName}`);
  if (!cover || !row.youtube_id) return null;
  return {
    id: row.id,
    youtubeId: row.youtube_id,
    title: row.video_title,
    cover,
    name: row.reviewer_name,
    country: textOrNull(row.country),
    quote: textOrNull(row.quote),
    trekSlug: row.trek_slug,
    trekName,
    trekHasPage: row.trek_has_page,
  };
};

/** One trek's video reviews in its page order; a row without a usable cover is left out. */
export const trekReviewVideos = (rows: readonly WebTrekReviewVideoRow[], trekSlug: string, photosBaseUrl: string, language: string): ReviewVideo[] =>
  rows
    .filter((row) => row.trek_slug === trekSlug)
    .toSorted((a, b) => a.position - b.position)
    .flatMap((row) => toReviewVideo(row, photosBaseUrl, language) ?? []);

/** The video reviews picked for the home page (Reviews › Videos on the home page), in the order set there. */
export const homeReviewVideos = (rows: readonly WebTrekReviewVideoRow[], photosBaseUrl: string, language: string): ReviewVideo[] =>
  rows
    .filter((row) => row.show_on_home)
    .toSorted((a, b) => (a.home_position ?? 0) - (b.home_position ?? 0))
    .flatMap((row) => toReviewVideo(row, photosBaseUrl, language) ?? []);

/** The privacy-enhanced YouTube player address: muted autoplay when it starts by itself, the JS API for sound and pausing. */
export const reviewVideoEmbedUrl = (youtubeId: string, { isMuted }: { isMuted: boolean }) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&mute=${isMuted ? 1 : 0}&playsinline=1&rel=0&enablejsapi=1`;

/** The video on YouTube itself ("Watch on YouTube"). */
export const reviewVideoWatchUrl = (youtubeId: string) => `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeId)}`;
