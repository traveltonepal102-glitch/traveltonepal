import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { REGION_LOCALE } from "@/features/regions/constants";
import { languagesOf } from "@/features/sites/lib/siteLanguages";
import type { TranslationRow } from "@/features/sites/lib/translationStatus";
import { listArticleTranslations, listPageTranslations, listTrekTranslations } from "@/features/sites/services/translationsRepository";
import type { Site } from "@/features/sites/types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { FIXED_PAGES, fixedPagesFor, itemWebsitePath } from "../constants";
import { pageColumn } from "../lib/pageRef";
import { formatSchemaJson } from "../lib/schemaJson";
import type { PageRef, SchemaBlock, SchemaBlockValues, SchemaPage } from "../types";

/** Postgres error codes the save can raise. */
const FOREIGN_KEY_VIOLATION = "23503";
const RLS_VIOLATION = "42501";

const STATUS_NOTES: Record<string, string> = { draft: "Draft: not on the website yet", hidden: "Hidden from the website" };

type Count = { schemaCount: number; shownCount: number };

/** Each page's blocks counted per language. */
type Counts = Map<string, Count>;

const NO_BLOCKS: Count = { schemaCount: 0, shownCount: 0 };

const countKey = ({ kind, key }: PageRef, language: SiteLanguage) => `${kind}:${key}:${language}`;

type PageColumns = { site_page_slug: string | null; trek_id: string | null; region_id: string | null; article_id: string | null };

/** The page a saved block is on (exactly one column is set). */
const rowPage = (row: PageColumns): PageRef => {
  if (row.site_page_slug) return { kind: "page", key: row.site_page_slug };
  if (row.trek_id) return { kind: "trek", key: row.trek_id };
  if (row.region_id) return { kind: "region", key: row.region_id };
  return { kind: "guide", key: row.article_id ?? "" };
};

/** A page of the list: the main language's counts, and each other language's number of blocks. */
const schemaPageOf = (site: Site, counts: Counts) => (ref: PageRef, name: string, websitePath: string, status: string | null): SchemaPage => ({
  ...ref,
  name,
  websitePath,
  offlineNote: (status && STATUS_NOTES[status]) ?? null,
  ...(counts.get(countKey(ref, site.language)) ?? NO_BLOCKS),
  otherLanguages: languagesOf(site)
    .filter((language) => language !== site.language)
    .map((language) => ({ language, schemaCount: (counts.get(countKey(ref, language)) ?? NO_BLOCKS).schemaCount })),
});

/** Regions are the main site's pages; a region website has none. */
const listRegionRows = async (site: Site) => {
  if (site.kind !== "main") return { data: [], error: null };
  const supabase = await createSupabaseServerClient();
  return supabase.from("regions").select("id, slug, region_translations!inner(name)").eq("region_translations.locale", REGION_LOCALE);
};

/**
 * Every page of the website that can have schemas (each website has its own): fixed pages first, then treks, regions
 * (the main site's) and guides A–Z. Throws on a database error.
 */
export const listSchemaPages = async (site: Site): Promise<SchemaPage[]> => {
  const supabase = await createSupabaseServerClient();
  const [schemas, treks, regions, articles] = await Promise.all([
    supabase.from("page_schemas").select("locale, site_page_slug, trek_id, region_id, article_id, is_shown").eq("site_id", site.id),
    supabase.from("treks").select("id, slug, status, trek_translations!inner(name)").eq("site_id", site.id).eq("trek_translations.locale", site.language),
    listRegionRows(site),
    supabase.from("articles").select("id, slug, status, article_translations!inner(title)").eq("site_id", site.id).eq("article_translations.locale", site.language),
  ]);
  if (schemas.error || treks.error || regions.error || articles.error) {
    const error = schemas.error ?? treks.error ?? regions.error ?? articles.error;
    throw new Error(`Could not load the structured data pages: ${error?.message}`);
  }

  const counts: Counts = new Map();
  for (const row of schemas.data) {
    const key = countKey(rowPage(row), row.locale);
    const count = counts.get(key) ?? NO_BLOCKS;
    counts.set(key, { schemaCount: count.schemaCount + 1, shownCount: count.shownCount + (row.is_shown ? 1 : 0) });
  }
  const toSchemaPage = schemaPageOf(site, counts);

  const byName = (a: SchemaPage, b: SchemaPage) => a.name.localeCompare(b.name);
  // A region website's main trek is its Home: its page is "/" (its own address moves there).
  const trekPath = (id: string, slug: string) => (id === site.homeTrekId ? "/" : itemWebsitePath("trek", slug, site.kind));
  return [
    ...fixedPagesFor(site.kind, site.language).map((page) => toSchemaPage({ kind: "page", key: page.slug }, page.label, page.websitePath, null)),
    ...treks.data
      .map((row) => toSchemaPage({ kind: "trek", key: row.id }, row.trek_translations[0]?.name ?? row.slug, trekPath(row.id, row.slug), row.status))
      .sort(byName),
    ...regions.data
      .map((row) => toSchemaPage({ kind: "region", key: row.id }, row.region_translations[0]?.name ?? row.slug, itemWebsitePath("region", row.slug, site.kind), null))
      .sort(byName),
    ...articles.data
      .map((row) => toSchemaPage({ kind: "guide", key: row.id }, row.article_translations[0]?.title || row.slug, itemWebsitePath("guide", row.slug, site.kind), row.status))
      .sort(byName),
  ];
};

/**
 * One page's blocks on the website in one language, in order, as the form shows them, with when they were last saved.
 * Throws on a database error.
 */
export const getPageSchemas = async (ref: PageRef, siteId: string, language: SiteLanguage): Promise<{ blocks: SchemaBlock[]; updatedAt: string | null }> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("page_schemas")
    .select("label, data, is_shown, updated_at")
    .eq("site_id", siteId)
    .eq("locale", language)
    .eq(pageColumn(ref), ref.key)
    .order("position");
  if (error) throw new Error(`Could not load the page's structured data: ${error.message}`);

  return {
    blocks: data.map((row) => ({ label: row.label, json: formatSchemaJson(row.data), isShown: row.is_shown })),
    updatedAt: data.reduce<string | null>((latest, row) => (latest && latest > row.updated_at ? latest : row.updated_at), null),
  };
};

export type SavePageSchemasResult = { ok: true } | { ok: false; reason: "not_found" | "forbidden" | "failed" };

/**
 * Replaces one page's blocks in one language on the website (save_page_schemas, one transaction); another website's
 * page is "not_found".
 */
export const savePageSchemas = async (ref: PageRef, blocks: SchemaBlockValues[], siteId: string, language: SiteLanguage): Promise<SavePageSchemasResult> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("save_page_schemas", {
    p_site_id: siteId,
    p_locale: language,
    p_page_kind: ref.kind,
    p_page_key: ref.key,
    p_schemas: blocks.map((block) => ({ label: block.label, data: block.data, is_shown: block.isShown })),
  });
  if (!error) return { ok: true };
  if (error.code === FOREIGN_KEY_VIOLATION) return { ok: false, reason: "not_found" };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };
  console.error(`save_page_schemas failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};

/**
 * The page's text rows per language (whether it is published in each, and its own address there), for its language
 * tabs. None for a website with one language, nor for a region (Travel To Nepal's, one language). Throws on a database error.
 */
export const getPageTranslationRows = async (ref: PageRef, site: Site): Promise<TranslationRow[]> => {
  if (site.extraLanguages.length === 0) return [];
  if (ref.kind === "trek") return (await listTrekTranslations([ref.key])).get(ref.key) ?? [];
  if (ref.kind === "guide") return (await listArticleTranslations([ref.key])).get(ref.key) ?? [];
  const slug = ref.kind === "page" ? FIXED_PAGES.find((page) => page.slug === ref.key)?.slug : undefined;
  return slug ? ((await listPageTranslations(site.id, site.language, [slug])).get(slug) ?? []) : [];
};
