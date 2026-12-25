import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { trekCacheTag } from "@ttn/config/websiteCache";
import { cacheLife, cacheTag } from "next/cache";

import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

/** A read's rows, or an error (a failed refresh then keeps the last good page). */
export const check = <Row>({ data, error }: { data: Row | null; error: { message: string } | null }, what: string): Row => {
  if (error || data === null) throw new Error(`Could not load ${what}: ${error?.message ?? "nothing found"}`);
  return data;
};

/*
 * A trek's full content, the heaviest read with a blog's (decided 2026-12-25): cached apart from the pages that show it,
 * so a page rebuilt for something else (a price on another trek's card, a review) doesn't read it again. "remote" keeps
 * it where all of the website's servers find it on Vercel; the plain cache is each server's own and starts empty.
 */

const readPageRows = async (slug: string, language: SiteLanguage) => {
  "use cache: remote";
  // It names its blogs (guidePages: one going on or off the website). Its own saves come by its own tag, below.
  cacheTag(CACHE_TAGS.trekPages, CACHE_TAGS.guidePages);
  cacheLife(DATABASE_CACHE_LIFE);
  const client = createDatabaseClient();
  const page = await client.from("web_trek_pages").select("*").eq("slug", slug).eq("locale", language).maybeSingle();
  if (page.error) throw new Error(`Could not load the trek "${slug}": ${page.error.message}`);
  const mainSlug = page.data?.main_slug ?? slug;
  cacheTag(trekCacheTag(mainSlug));
  const [photos, saved] = await Promise.all([
    client.from("web_trek_photos").select("*").eq("trek_slug", mainSlug),
    // Read with the page: the treks' cached list keeps the day of an older save (a trek's save doesn't always refresh it).
    client.from("web_treks").select("updated_at").eq("main_slug", mainSlug).eq("locale", language).maybeSingle(),
  ]);
  if (saved.error) throw new Error(`Could not load when the trek was saved: ${saved.error.message}`);
  return { page: page.data, photos: check(photos, "the trek's photos"), updatedAt: saved.data?.updated_at };
};

/** Who leads it: a trek's save changes who, a trekking guide's save their words. */
const readTrekGuides = async (mainSlug: string, language: SiteLanguage) => {
  "use cache: remote";
  cacheTag(CACHE_TAGS.trekPages, CACHE_TAGS.trekkingGuides, trekCacheTag(mainSlug));
  cacheLife(DATABASE_CACHE_LIFE);
  const guides = await createDatabaseClient().from("web_trek_guides").select("*").eq("trek_slug", mainSlug).in("locale", readLanguagesFor(language));
  return pickLanguage(check(guides, "the trek's guides"), language, (guide) => guide.id);
};

/**
 * A trek's own rows for its page in `language`, by its address in that language; `page` is null when it has none
 * there. Photos are shared; its trekking guides' words are the language's where translated, else the main language's.
 */
export const readTrekRows = async (slug: string, language: SiteLanguage) => {
  const rows = await readPageRows(slug, language);
  return { ...rows, guides: rows.page ? await readTrekGuides(rows.page.main_slug, language) : [] };
};
