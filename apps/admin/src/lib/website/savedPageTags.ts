import { guideCacheTag, isPageCacheTag, trekCacheTag, WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import type { WebsiteCacheTag } from "@ttn/config/websiteCache";

/**
 * What a website shows of one trek or travel guide, read before and after a save (services/publicPageRepository.ts).
 * The texts are only compared, never shown.
 */
export type PublicPage = {
  /** Its main slug, or null while the website doesn't show it (a draft, a day to come). */
  mainSlug: string | null;
  /** The languages it is in and its address in each: other full pages name it by them. */
  address: string;
  /** What other pages show of it: its card, address, videos, people and Google settings. */
  shared: string;
  /** Which parts its page has (a trek's; the footers link to them). */
  outline: string;
};

/** Not on the website: a new one before its first save. */
export const NOT_PUBLIC: PublicPage = { mainSlug: null, address: "", shared: "", outline: "" };

const tagsFor = (before: PublicPage | null, after: PublicPage | null, everyPage: WebsiteCacheTag, cards: WebsiteCacheTag, ownPage: (slug: string, before: PublicPage, after: PublicPage) => WebsiteCacheTag[]) => {
  // Not known what changed: every page that may show it.
  if (!before || !after) return [everyPage];
  // On the website neither before nor after: no page shows it.
  if (before.mainSlug === null && after.mainSlug === null) return [];
  if (after.mainSlug === null || before.mainSlug !== after.mainSlug || before.address !== after.address) return [everyPage];
  const tags = ownPage(after.mainSlug, before, after);
  if (tags.some((tag) => tag.includes(":") && !isPageCacheTag(tag))) return [everyPage];
  return before.shared === after.shared ? tags : [cards, ...tags];
};

/**
 * The tags a trek's save refreshes (decided 2026-12-25): its own page; the pages that show treks too when what they
 * show of it changed, without reading the other treks' full content again; everything when it goes on or off the
 * website or its address changes; none for a draft. null (it couldn't be read) refreshes every page.
 */
export const trekSaveTags = (before: PublicPage | null, after: PublicPage | null): WebsiteCacheTag[] =>
  tagsFor(before, after, WEBSITE_CACHE_TAGS.treks, WEBSITE_CACHE_TAGS.trekCards, (slug, was, is) => [
    trekCacheTag(slug),
    WEBSITE_CACHE_TAGS.trekDates,
    ...(was.outline === is.outline ? [] : [WEBSITE_CACHE_TAGS.trekOutline]),
  ]);

/** The same for a travel guide's save. */
export const guideSaveTags = (before: PublicPage | null, after: PublicPage | null): WebsiteCacheTag[] =>
  tagsFor(before, after, WEBSITE_CACHE_TAGS.travelGuides, WEBSITE_CACHE_TAGS.guideCards, (slug) => [guideCacheTag(slug)]);

/**
 * A value's shape: its lists' lengths and which texts are blank, not their words. A section shows when it has
 * something, so the parts of a page can change only when this does.
 */
export const outlineOf = (value: unknown): unknown => {
  if (typeof value === "string") return value.trim() !== "";
  if (Array.isArray(value)) return value.map(outlineOf);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, outlineOf(item)]));
  return value === null || value === undefined ? null : true;
};
