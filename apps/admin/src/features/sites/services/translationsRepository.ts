import "server-only";
import { isSiteLanguage } from "@ttn/config/siteLanguage";

import type { SitePageSlug } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { TranslationRow } from "../lib/translationStatus";

type RawRow = { locale: string; updated_at?: string; is_published?: boolean; slug?: string | null };

const toRows = (rows: readonly RawRow[]): TranslationRow[] =>
  rows.flatMap((row) =>
    isSiteLanguage(row.locale) ? [{ locale: row.locale, updatedAt: row.updated_at ?? null, isPublished: row.is_published ?? null, slug: row.slug ?? null }] : [],
  );

const fail = (what: string, message: string): never => {
  throw new Error(`Could not load the ${what} languages: ${message}`);
};

/** A trek's text rows per language (for its language tabs and the Treks list). */
export const listTrekTranslations = async (trekIds: readonly string[]): Promise<Map<string, TranslationRow[]>> => {
  if (trekIds.length === 0) return new Map();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("trek_translations").select("trek_id, locale, updated_at, is_published, slug").in("trek_id", [...trekIds]);
  if (error) fail("trek", error.message);
  return groupBy(data ?? [], (row) => row.trek_id);
};

/** A travel guide's text rows per language. */
export const listArticleTranslations = async (articleIds: readonly string[]): Promise<Map<string, TranslationRow[]>> => {
  if (articleIds.length === 0) return new Map();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("article_translations").select("article_id, locale, updated_at, is_published, slug").in("article_id", [...articleIds]);
  if (error) fail("guide", error.message);
  return groupBy(data ?? [], (row) => row.article_id);
};

/** An author's text rows per language (no publish step: an author's words show wherever their texts do). */
export const listAuthorTranslations = async (authorIds: readonly string[]): Promise<Map<string, TranslationRow[]>> => {
  if (authorIds.length === 0) return new Map();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("author_translations").select("author_id, locale").in("author_id", [...authorIds]);
  if (error) fail("author", error.message);
  return groupBy(data ?? [], (row) => row.author_id);
};

/** A trekking guide's text rows per language (no publish step). */
export const listGuideTranslations = async (guideIds: readonly string[]): Promise<Map<string, TranslationRow[]>> => {
  if (guideIds.length === 0) return new Map();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("trekking_guide_translations").select("guide_id, locale").in("guide_id", [...guideIds]);
  if (error) fail("trekking guide", error.message);
  return groupBy(data ?? [], (row) => row.guide_id);
};

/** Fixed pages' rows per language: the main language from site_pages, the others from site_page_translations. */
export const listPageTranslations = async (siteId: string, mainLanguage: string, slugs: readonly SitePageSlug[]): Promise<Map<string, TranslationRow[]>> => {
  const supabase = await createSupabaseServerClient();
  const [pages, translations] = await Promise.all([
    supabase.from("site_pages").select("slug, updated_at").eq("site_id", siteId).in("slug", [...slugs]),
    supabase.from("site_page_translations").select("slug, locale, updated_at, is_published").eq("site_id", siteId).in("slug", [...slugs]),
  ]);
  if (pages.error) fail("page", pages.error.message);
  if (translations.error) fail("page", translations.error.message);
  const main = (pages.data ?? []).map((row) => ({ slug: row.slug, locale: mainLanguage, updated_at: row.updated_at, is_published: true }));
  return groupBy([...main, ...(translations.data ?? [])], (row) => row.slug);
};

const groupBy = <Row extends RawRow>(rows: readonly Row[], keyOf: (row: Row) => string) => {
  const groups = new Map<string, Row[]>();
  for (const row of rows) groups.set(keyOf(row), [...(groups.get(keyOf(row)) ?? []), row]);
  return new Map([...groups].map(([key, items]) => [key, toRows(items)]));
};
