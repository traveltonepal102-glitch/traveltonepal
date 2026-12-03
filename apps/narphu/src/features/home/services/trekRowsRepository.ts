import "server-only";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { createDatabaseClient } from "@/lib/database";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

/** A read's rows, or an error (a failed refresh then keeps the last good page). */
export const check = <Row>({ data, error }: { data: Row | null; error: { message: string } | null }, what: string): Row => {
  if (error || data === null) throw new Error(`Could not load ${what}: ${error?.message ?? "nothing found"}`);
  return data;
};

/**
 * A trek's own rows for its page in `language`, by its address in that language; `page` is null when it has none
 * there. Photos are shared; its trekking guides' words are the language's where translated, else the main language's.
 */
export const readTrekRows = async (slug: string, language: SiteLanguage) => {
  const client = createDatabaseClient();
  const page = await client.from("web_trek_pages").select("*").eq("slug", slug).eq("locale", language).maybeSingle();
  if (page.error) throw new Error(`Could not load the trek "${slug}": ${page.error.message}`);
  const mainSlug = page.data?.main_slug ?? slug;
  const [photos, guides] = await Promise.all([
    client.from("web_trek_photos").select("*").eq("trek_slug", mainSlug),
    client.from("web_trek_guides").select("*").eq("trek_slug", mainSlug).in("locale", readLanguagesFor(language)),
  ]);
  return { page: page.data, photos: check(photos, "the trek's photos"), guides: pickLanguage(check(guides, "the trek's guides"), language, (guide) => guide.id) };
};
