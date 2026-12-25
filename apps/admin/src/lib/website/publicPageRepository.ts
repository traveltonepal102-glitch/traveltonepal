import "server-only";
import { createClient } from "@supabase/supabase-js";
import { SITE_ID_HEADER } from "@ttn/config/sites";
import { TREK_OUTLINE_COLUMNS } from "@ttn/config/websiteCache";

import { env } from "@/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { NOT_PUBLIC, outlineOf } from "./savedPageTags";
import type { PublicPage } from "./savedPageTags";

/** A save waits this long at most for the "before" read; without it, every page is refreshed as before. */
const TIMEOUT_MS = 3000;

type Row = Record<string, unknown>;

/** The website's own view of the database: the public key and the header that names the website, as its server reads it. */
const createWebsiteView = (siteId: string) =>
  createClient(env.SUPABASE_URL, env.SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { [SITE_ID_HEADER]: siteId } },
  });

const rowsOf = ({ data, error }: { data: Row[] | null; error: { message: string } | null }, what: string): Row[] => {
  if (error || !data) throw new Error(`Could not read ${what}: ${error?.message ?? "nothing found"}`);
  return data;
};

const without = (rows: readonly Row[], column: string) => rows.map((row) => Object.fromEntries(Object.entries(row).filter(([key]) => key !== column)));

const addressOf = (rows: readonly Row[]) => JSON.stringify(rows.map((row) => [row.locale, row.slug, row.has_page]));

const mainSlugOf = (rows: readonly Row[]) => (typeof rows[0]?.main_slug === "string" ? rows[0].main_slug : null);

/** null instead of an error: the save goes on, and its refresh covers every page. */
const orNull = async (what: string, read: () => Promise<PublicPage>): Promise<PublicPage | null> => {
  try {
    return await read();
  } catch (error) {
    console.error(`${what} not compared, every page is refreshed: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
};

/** A trek as its website shows it. What other pages show of a trek must be read here, or they keep the old one. */
export const readPublicTrek = (siteId: string, trekId: string): Promise<PublicPage | null> =>
  orNull("Trek", async () => {
    const website = createWebsiteView(siteId);
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    const cards = rowsOf(await website.from("web_treks").select("*").eq("id", trekId).order("locale").abortSignal(signal), "the trek's card");
    const mainSlug = mainSlugOf(cards);
    if (!mainSlug) return NOT_PUBLIC;

    const admin = await createSupabaseServerClient();
    const [videos, guides, google, outline] = await Promise.all([
      website.from("web_trek_review_videos").select("*").eq("trek_slug", mainSlug).order("id").abortSignal(signal),
      // About's team lists the people who lead a trek.
      website.from("web_trek_guides").select("id, locale").eq("trek_slug", mainSlug).order("id").order("locale").abortSignal(signal),
      admin.from("trek_translations").select("locale, canonical_path, hide_from_google").eq("trek_id", trekId).order("locale").abortSignal(signal),
      website
        .from("web_trek_pages")
        .select(`locale, ${TREK_OUTLINE_COLUMNS}`)
        .eq("id", trekId)
        .order("locale")
        .abortSignal(signal),
    ]);
    const pages = rowsOf(outline as { data: Row[] | null; error: { message: string } | null }, "the trek's page");
    return {
      mainSlug,
      address: addressOf(cards),
      // updated_at changes with every save; only the trek's own page and the sitemap show it.
      shared: JSON.stringify([without(cards, "updated_at"), rowsOf(videos, "the trek's videos"), rowsOf(guides, "the trek's guides"), rowsOf(google, "the trek's Google settings")]),
      outline: JSON.stringify(pages.map((page) => [page.locale, page.hidden_shared_sections, outlineOf(page)])),
    };
  });

/** A travel guide as its website shows it. */
export const readPublicGuide = (siteId: string, articleId: string): Promise<PublicPage | null> =>
  orNull("Travel guide", async () => {
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    const cards = rowsOf(await createWebsiteView(siteId).from("web_travel_guides").select("*").eq("id", articleId).order("locale").abortSignal(signal), "the guide's card");
    const mainSlug = mainSlugOf(cards);
    if (!mainSlug) return NOT_PUBLIC;

    const admin = await createSupabaseServerClient();
    const google = await admin.from("article_translations").select("locale, canonical_path, hide_from_google").eq("article_id", articleId).order("locale").abortSignal(signal);
    // updated_on shows on the guide's own page only.
    return { mainSlug, address: addressOf(cards), shared: JSON.stringify([without(cards, "updated_on"), rowsOf(google, "the guide's Google settings")]), outline: "" };
  });
