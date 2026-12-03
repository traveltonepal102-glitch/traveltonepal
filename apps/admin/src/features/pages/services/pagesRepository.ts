import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { PHOTO_COLUMNS, toPhoto } from "@/features/photos/services/photosRepository";
import type { Photo } from "@/features/photos/types";
import type { Database, Json, SitePageSlug } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { legalContentOf } from "../lib/pageContent";
import { LIST_PAGES } from "../constants";
import type { LegalPagesValues, ListPagesValues, PageTopValues, SitePage } from "../types";

type PageRow = Database["public"]["Tables"]["site_pages"]["Row"];

/** Selects the page's top photo and share photo with the row. */
const PHOTO_SELECT = `photo:photos!site_pages_photo_id_fkey(${PHOTO_COLUMNS})` as const;
const SHARE_COLUMNS = `share:photos!site_pages_share_photo_id_fkey(${PHOTO_COLUMNS})` as const;

/** The top of the page and its Google result, as the forms edit them. */
const toPageTop = (row: PageRow): PageTopValues => ({
  eyebrow: row.eyebrow,
  heading: row.heading,
  intro: row.intro,
  seoTitle: row.seo_title,
  seoDescription: row.seo_description,
  seoKeyword: row.seo_keyword,
  photoId: row.photo_id,
  sharePhotoId: row.share_photo_id,
  canonicalPath: row.canonical_path,
  hideFromGoogle: row.hide_from_google,
});

type TranslationRow = Database["public"]["Tables"]["site_page_translations"]["Row"];

/**
 * A fixed page in an extra language (2026-11-29): its text columns from site_page_translations (photos, the founder and
 * the photos by place stay the main language's), or the main language's text where nothing is saved in it yet.
 */
const withTranslation = (row: PageRow, translation: TranslationRow | undefined): PageRow =>
  translation
    ? {
        ...row,
        eyebrow: translation.eyebrow,
        heading: translation.heading,
        intro: translation.intro,
        seo_title: translation.seo_title,
        seo_description: translation.seo_description,
        seo_keyword: translation.seo_keyword,
        content: translation.content,
        canonical_path: translation.canonical_path,
        hide_from_google: translation.hide_from_google,
        updated_at: translation.updated_at,
      }
    : row;

/** The site's pages' saved text in `language` (an extra language), by slug. */
const listTranslations = async (siteId: string, slugs: readonly SitePageSlug[], language: SiteLanguage | undefined) => {
  if (!language) return new Map<string, TranslationRow>();
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("site_page_translations").select("*").eq("site_id", siteId).eq("locale", language).in("slug", [...slugs]);
  if (error) throw new Error(`Could not load the pages in ${language}: ${error.message}`);
  return new Map(data.map((row) => [row.slug, row]));
};

/** When each of the site's pages was last saved, for the Pages list. Throws when the database can't be read. */
export const listPageUpdates = async (siteId: string): Promise<Partial<Record<SitePageSlug, string>>> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("site_pages").select("slug, updated_at").eq("site_id", siteId);
  if (error) throw new Error(`Could not load the pages: ${error.message}`);
  return Object.fromEntries(data.map((row) => [row.slug, row.updated_at]));
};

/**
 * One of the site's pages with its photos (by place), or null when it has no row; with `language` (an extra language)
 * its text in that language. Throws when the database can't be read.
 */
export const getSitePage = async (siteId: string, slug: SitePageSlug, language?: SiteLanguage): Promise<SitePage | null> => {
  const supabase = await createSupabaseServerClient();
  const [page, photos, translations] = await Promise.all([
    supabase.from("site_pages").select(`*, ${PHOTO_SELECT}, ${SHARE_COLUMNS}`).eq("site_id", siteId).eq("slug", slug).maybeSingle(),
    supabase.from("site_page_photos").select(`position, photo:photos!site_page_photos_photo_id_fkey(${PHOTO_COLUMNS})`).eq("site_id", siteId).eq("page_slug", slug).order("position"),
    listTranslations(siteId, [slug], language),
  ]);
  if (page.error) throw new Error(`Could not load the ${slug} page: ${page.error.message}`);
  if (photos.error) throw new Error(`Could not load the ${slug} page's photos: ${photos.error.message}`);
  const row = page.data && { ...page.data, ...withTranslation(page.data, translations.get(slug)) };
  if (!row) return null;

  return {
    slug: row.slug,
    top: toPageTop(row),
    photo: row.photo ? toPhoto(row.photo) : null,
    sharePhoto: row.share ? toPhoto(row.share) : null,
    founderAuthorId: row.founder_author_id,
    photoSlots: photos.data.reduce<(Photo | null)[]>((slots, item) => {
      slots[item.position - 1] = item.photo ? toPhoto(item.photo) : null;
      return slots;
    }, []),
    content: row.content,
    updatedAt: row.updated_at,
  };
};

/**
 * Several of the site's pages with their top photo and share photo (not their photos by place), in any order; with
 * `language` (an extra language) their text in that language. Throws when the database can't be read.
 */
export const getSitePages = async (siteId: string, slugs: readonly SitePageSlug[], language?: SiteLanguage): Promise<SitePage[]> => {
  const supabase = await createSupabaseServerClient();
  const [{ data, error }, translations] = await Promise.all([
    supabase.from("site_pages").select(`*, ${PHOTO_SELECT}, ${SHARE_COLUMNS}`).eq("site_id", siteId).in("slug", [...slugs]),
    listTranslations(siteId, slugs, language),
  ]);
  if (error) throw new Error(`Could not load the pages: ${error.message}`);
  return data.map((saved) => ({ ...saved, ...withTranslation(saved, translations.get(saved.slug)) })).map((row) => ({
    slug: row.slug,
    top: toPageTop(row),
    photo: row.photo ? toPhoto(row.photo) : null,
    sharePhoto: row.share ? toPhoto(row.share) : null,
    founderAuthorId: row.founder_author_id,
    photoSlots: [],
    content: row.content,
    updatedAt: row.updated_at,
  }));
};

export type SavePageResult = { ok: true } | { ok: false; reason: "forbidden" | "missing_photo" | "founder" | "failed" };

const RLS_VIOLATION = "42501";
const FOREIGN_KEY_VIOLATION = "23503";
const INVALID_VALUE = "22023";

/** Saving in an extra language: which one, and whether the page shows in it. */
export type PageTranslation = { language: SiteLanguage; isPublished: boolean };

/** A page's text as save_site_page_text takes it (photos and the founder stay the main language's). */
const toPageTextPayload = (page: SavePageInput, translation: PageTranslation) => ({
  eyebrow: page.eyebrow,
  heading: page.heading,
  intro: page.intro,
  seo_title: page.seoTitle,
  seo_description: page.seoDescription,
  seo_keyword: page.seoKeyword,
  canonical_path: page.canonicalPath,
  hide_from_google: page.hideFromGoogle,
  content: page.content,
  is_published: translation.isPublished,
});

/** `photoIds`: the page's photos by place, null for an empty place. */
export type SavePageInput = PageTopValues & { founderAuthorId?: string | null; photoIds?: (string | null)[]; content: Json };

/** A page as save_site_page takes it. */
export const toPagePayload = (page: SavePageInput) => ({
  eyebrow: page.eyebrow,
  heading: page.heading,
  intro: page.intro,
  seo_title: page.seoTitle,
  seo_description: page.seoDescription,
  seo_keyword: page.seoKeyword,
  photo_id: page.photoId ?? "",
  share_photo_id: page.sharePhotoId ?? "",
  canonical_path: page.canonicalPath,
  hide_from_google: page.hideFromGoogle,
  founder_author_id: page.founderAuthorId ?? "",
  content: page.content,
});

const toSaveResult = (functionName: string, error: { code: string; message: string } | null): SavePageResult => {
  if (!error) return { ok: true };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };
  if (error.code === FOREIGN_KEY_VIOLATION) return { ok: false, reason: "missing_photo" };
  if (error.code === INVALID_VALUE) return { ok: false, reason: "founder" };
  console.error(`${functionName} failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};

/**
 * Saves one of the site's pages in one transaction (save_site_page): its top, Google result, own parts and photos. With
 * `translation`, only its text in that extra language (save_site_page_text).
 */
export const saveSitePage = async (siteId: string, slug: SitePageSlug, page: SavePageInput, translation?: PageTranslation): Promise<SavePageResult> => {
  const supabase = await createSupabaseServerClient();
  if (translation) {
    const { error } = await supabase.rpc("save_site_page_text", { p_site_id: siteId, p_slug: slug, p_locale: translation.language, p_page: toPageTextPayload(page, translation) });
    return toSaveResult("save_site_page_text", error);
  }
  const { error } = await supabase.rpc("save_site_page", { p_site_id: siteId, p_slug: slug, p_page: toPagePayload(page), p_photo_ids: (page.photoIds ?? []).map((id) => id ?? "") });
  return toSaveResult("save_site_page", error);
};

/** Saves several of the site's pages together, in one transaction (save_site_pages), e.g. the four list or legal pages. */
const saveSitePages = async (siteId: string, pages: Partial<Record<SitePageSlug, SavePageInput>>, translation?: PageTranslation): Promise<SavePageResult> => {
  const supabase = await createSupabaseServerClient();
  if (translation) {
    const texts = Object.fromEntries(Object.entries(pages).map(([slug, page]) => [slug, toPageTextPayload(page, translation)]));
    const { error } = await supabase.rpc("save_site_pages_text", { p_site_id: siteId, p_locale: translation.language, p_pages: texts });
    return toSaveResult("save_site_pages_text", error);
  }
  const payload = Object.fromEntries(Object.entries(pages).map(([slug, page]) => [slug, toPagePayload(page)]));
  const { error } = await supabase.rpc("save_site_pages", { p_site_id: siteId, p_pages: payload });
  return toSaveResult("save_site_pages", error);
};

/** Whether a list page's top shows a photo (Home, Treks, Regions); the others never keep one. */
const hasTopPhoto = (slug: string) => LIST_PAGES.some((page) => page.slug === slug && page.hasTopPhoto);

/** The list pages: their tops (with the photo, where the page shows one) and Google results (no own parts). */
export const saveListPages = (siteId: string, pages: ListPagesValues, translation?: PageTranslation): Promise<SavePageResult> =>
  saveSitePages(
    siteId,
    Object.fromEntries(Object.entries(pages).map(([slug, page]) => [slug, { ...page, photoId: hasTopPhoto(slug) ? page.photoId : null, content: {} }])),
    translation,
  );

/** The four legal pages: title, intro and their text, lawyer check and date (no photos, no Google result: title and intro). */
export const saveLegalPages = (siteId: string, pages: LegalPagesValues, translation?: PageTranslation): Promise<SavePageResult> =>
  saveSitePages(
    siteId,
    Object.fromEntries(
      Object.entries(pages).map(([slug, page]) => [
        slug,
        { eyebrow: "", heading: page.heading, intro: page.intro, seoTitle: "", seoDescription: "", seoKeyword: "", photoId: null, sharePhotoId: null, canonicalPath: "", hideFromGoogle: false, content: legalContentOf(page) },
      ]),
    ),
    translation,
  );
