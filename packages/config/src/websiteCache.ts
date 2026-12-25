/**
 * How the admin tells the website that saved content changed. The website caches its database reads under these
 * tags; after a save the admin POSTs the changed tags to the website's refresh route, signed with REVALIDATE_SECRET.
 */
export const WEBSITE_CACHE_TAGS = {
  regions: "regions",
  treks: "treks",
  travelGuides: "travel-guides",
  trekkingGuides: "trekking-guides",
  /** Site settings: contact details, company and licences, social links (shown on every page). */
  settings: "settings",
  /** Pages: About, Contact (with the About team, from Authors and Trekking guides). */
  pages: "pages",
  /** Reviews the admin chose to show, and the overall ratings (home, About and trek pages). */
  reviews: "reviews",
  /** Custom adventures: the home page section's words and its cards. */
  adventures: "adventures",
  /** Structured data: the SEO person's own JSON-LD blocks on any page. */
  structuredData: "structured-data",
  /** Redirects: the old addresses typed in admin › Redirects (followed where no page answers). */
  redirects: "redirects",
  /** Which parts the treks' pages have (the footers link to the main trek's): saved with a trek. */
  trekOutline: "trek-outline",
  /** The day each trek was last saved (Travel To Nepal's sitemap): saved with a trek. */
  trekDates: "trek-dates",
  /** Every trek's full page content: never sent alone, "treks" covers it (toRefreshedTags). */
  trekPages: "trek-pages",
  /** Every travel guide's full page content, covered by "travel-guides". */
  guidePages: "guide-pages",
  /** Sent instead of "treks" when only the treks' cards changed: the full pages' content is kept. */
  trekCards: "trek-cards",
  /** The same instead of "travel-guides". */
  guideCards: "guide-cards",
} as const;

type SharedCacheTag = (typeof WEBSITE_CACHE_TAGS)[keyof typeof WEBSITE_CACHE_TAGS];

/** One trek's or one travel guide's own content, by its main slug. */
type PageCacheTag = `trek:${string}` | `guide:${string}`;

export type WebsiteCacheTag = SharedCacheTag | PageCacheTag;

export const WEBSITE_CACHE_TAG_VALUES: readonly SharedCacheTag[] = Object.values(WEBSITE_CACHE_TAGS);

/**
 * A trek's own content (its page, Home for the main trek, the blogs that show its days). "treks" stays for what other
 * pages show of it: its card, its videos, its address (decided 2026-12-25: one tag for both made every trek save
 * rebuild the whole website). A read of a trek's full page carries this one and "trek-pages".
 */
export const trekCacheTag = (mainSlug: string) => `trek:${mainSlug}` as const;

/** A travel guide's own content, as trekCacheTag; "travel-guides" stays for its card and address. */
export const guideCacheTag = (mainSlug: string) => `guide:${mainSlug}` as const;

/**
 * The columns of web_trek_pages that say which parts a trek's page has ("trek-outline"): the footers read them
 * (@ttn/site-data/trekOutline) and the admin compares them, so a new footer link to a part needs its column here.
 */
export const TREK_OUTLINE_COLUMNS = "main_slug, hidden_shared_sections, group_prices, region_month_ratings, included, excluded, faqs, map_place, my_maps_id";

const PAGE_TAG = /^(trek|guide):[a-z0-9]+(-[a-z0-9]+)*$/;
const PAGE_TAG_MAX_LENGTH = 120;

/** Whether this names one trek or guide ("trek:langtang-valley-trek"), with a slug the database allows. */
export const isPageCacheTag = (tag: string): tag is PageCacheTag => tag.length <= PAGE_TAG_MAX_LENGTH && PAGE_TAG.test(tag);

/**
 * What a website refreshes for the tags it was sent (decided 2026-12-25). The full pages' content is the heaviest read,
 * cached apart from the pages under "trek-pages" and "guide-pages": "treks" and "travel-guides" refresh it too, so a
 * save that doesn't say more stays safe, while "trek-cards" and "guide-cards" rebuild the same pages without reading it.
 */
export const toRefreshedTags = (tags: readonly WebsiteCacheTag[]): WebsiteCacheTag[] => {
  const { treks, travelGuides, trekPages, guidePages, trekCards, guideCards } = WEBSITE_CACHE_TAGS;
  const refreshed: Partial<Record<WebsiteCacheTag, readonly WebsiteCacheTag[]>> = {
    [treks]: [treks, trekPages],
    [travelGuides]: [travelGuides, guidePages],
    [trekCards]: [treks],
    [guideCards]: [travelGuides],
  };
  return [...new Set(tags.flatMap((tag) => refreshed[tag] ?? [tag]))];
};

/** The same refresh in the tags every website knew before 2026-12-25: more pages, never fewer. */
export const toBroadCacheTags = (tags: readonly WebsiteCacheTag[]): WebsiteCacheTag[] => {
  const { treks, travelGuides, trekOutline, trekDates, trekPages, guidePages, trekCards, guideCards } = WEBSITE_CACHE_TAGS;
  const ofTreks: readonly WebsiteCacheTag[] = [trekOutline, trekDates, trekPages, trekCards];
  const ofGuides: readonly WebsiteCacheTag[] = [guidePages, guideCards];
  const broad = (tag: WebsiteCacheTag): WebsiteCacheTag => {
    if (tag.startsWith("trek:") || ofTreks.includes(tag)) return treks;
    return tag.startsWith("guide:") || ofGuides.includes(tag) ? travelGuides : tag;
  };
  return [...new Set(tags.map(broad))];
};

/** The website's route that refreshes tags: POST { tags: [...] } with "Authorization: Bearer <secret>". */
export const WEBSITE_REFRESH_PATH = "/api/revalidate";

/** Both apps reject a shorter secret (it is a shared password between two servers). */
export const REVALIDATE_SECRET_MIN_LENGTH = 32;
