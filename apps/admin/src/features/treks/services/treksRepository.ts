import "server-only";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";
import { orderTrekSections } from "@ttn/config/trekPageSections";
import { cache } from "react";
import { z } from "zod";

import { PHOTO_COLUMNS, toPhoto } from "@/features/photos/services/photosRepository";
import type { PhotoColumnsRow } from "@/features/photos/services/photosRepository";
import { videoTitleMap } from "@/features/videos/services/videosRepository";
import { EMPTY_RICH_TEXT, richTextDocSchema } from "@/lib/richText/richText";
import type { Database } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import { REGION_LOCALE } from "@/features/regions/constants";
import { contentLocaleOf, currentContentLocale } from "@/features/sites/lib/contentLocale";
import { translationFailureOf } from "@/features/sites/lib/translationSaveErrors";
import type { TranslationSaveFailure } from "@/features/sites/lib/translationSaveErrors";
import type { TranslationFieldsValues } from "@/features/sites/schemas/translationFieldsSchema";

import { BADGE_ICON_VALUES, FAQ_ICON_VALUES, KNOW_ICON_VALUES, MEAL_VALUES, PACKING_ICON_VALUES, SHARED_SECTION_KEYS } from "../constants";
import type { GroupPrice, ItineraryDay, Meal, RegionOption, SharedSectionKey, SimilarTrekOption, Trek, TrekFormValues, TrekReviewVideo } from "../types";

type TrekRow = Database["public"]["Tables"]["treks"]["Row"];
type TextRow = Database["public"]["Tables"]["trek_translations"]["Row"];
type DayRow = Database["public"]["Tables"]["trek_days"]["Row"];
type PriceRow = Database["public"]["Tables"]["trek_group_prices"]["Row"];
type PriceTextRow = Database["public"]["Tables"]["trek_group_price_translations"]["Row"];
type DayTextRow = Database["public"]["Tables"]["trek_day_translations"]["Row"];

/** Postgres error codes save_trek can raise. */
const FOREIGN_KEY_VIOLATION = "23503";
const UNIQUE_VIOLATION = "23505";
const NOT_FOUND = "P0002";
const RLS_VIOLATION = "42501";

const TREK_COLUMNS = `*,
  trek_translations!inner(*, share:photos!trek_translations_share_photo_id_fkey(${PHOTO_COLUMNS})),
  cover:photos!treks_cover_photo_id_fkey(${PHOTO_COLUMNS}),
  intro:photos!treks_intro_photo_id_fkey(${PHOTO_COLUMNS}),
  trek_photos(position, photo:photos(${PHOTO_COLUMNS})),
  trek_days(*, photo:photos(${PHOTO_COLUMNS}), trek_day_translations!inner(*)),
  trek_group_prices(*, trek_group_price_translations!inner(*)),
  trek_similar!trek_similar_trek_id_fkey(position, similar_trek_id),
  trek_guides(position, guide_id),
  trek_articles(position, article_id),
  trek_regions(position, region_id),
  trek_review_videos(id, position, youtube_id, reviewer_name, country, quote, cover:photos!trek_review_videos_cover_photo_id_fkey(${PHOTO_COLUMNS}))` as const;

type DayQueryRow = DayRow & { photo: PhotoColumnsRow | null; trek_day_translations: DayTextRow[] };

type TrekQueryRow = TrekRow & {
  trek_translations: (TextRow & { share: PhotoColumnsRow | null })[];
  cover: PhotoColumnsRow | null;
  intro: PhotoColumnsRow | null;
  trek_photos: { position: number; photo: PhotoColumnsRow }[];
  trek_days: DayQueryRow[];
  trek_group_prices: (PriceRow & { trek_group_price_translations: PriceTextRow[] })[];
  trek_similar: { position: number; similar_trek_id: string }[];
  trek_guides: { position: number; guide_id: string }[];
  trek_articles: { position: number; article_id: string }[];
  trek_regions: RouteRegionRow[];
  trek_review_videos: ReviewVideoQueryRow[];
};

type ReviewVideoQueryRow = {
  id: string;
  position: number;
  youtube_id: string;
  reviewer_name: string;
  country: string | null;
  quote: string | null;
  cover: PhotoColumnsRow | null;
};

/** The video reviews in page order, each with the library's title. */
const toReviewVideos = (rows: ReviewVideoQueryRow[], videoTitles: Map<string, string>): TrekReviewVideo[] =>
  [...rows]
    .sort((a, b) => a.position - b.position)
    .map((row) => ({
      id: row.id,
      youtubeId: row.youtube_id,
      title: videoTitles.get(row.youtube_id) ?? "",
      cover: row.cover ? toPhoto(row.cover) : null,
      name: row.reviewer_name,
      country: row.country ?? "",
      quote: row.quote ?? "",
    }));

type RouteRegionRow = { position: number; region_id: string };

/** The regions after the main one, in route order. */
const toRouteRegionIds = (rows: RouteRegionRow[]) => [...rows].sort((a, b) => a.position - b.position).map((row) => row.region_id);

const toGroupPrices = (rows: TrekQueryRow["trek_group_prices"]): GroupPrice[] =>
  [...rows]
    .sort((a, b) => a.position - b.position)
    .flatMap((row) => {
      const [text] = row.trek_group_price_translations;
      if (!text) return [];
      return [{ id: row.id, label: text.label, shortLabel: text.short_label, priceUsd: row.price_usd, team: text.team, isDefault: row.is_default }];
    });

/** Days in order, with their English text (a day without it is skipped). */
const toItinerary = (days: DayQueryRow[]): ItineraryDay[] =>
  [...days]
    .sort((a, b) => a.position - b.position)
    .flatMap((day) => {
      const [text] = day.trek_day_translations;
      if (!text) return [];
      return [
        {
          id: day.id,
          place: text.place,
          highPlace: text.high_place,
          title: text.title,
          subtitle: text.subtitle,
          duration: text.duration,
          altitudeM: day.altitude_m,
          sleepAltitudeM: day.sleep_altitude_m,
          isHighPoint: day.is_high_point,
          meals: day.meals.filter(isMeal),
          regionId: day.region_id,
          description: richTextSchema.parse(text.description),
          photo: day.photo ? toPhoto(day.photo) : null,
        },
      ];
    });

const isMeal = (value: string): value is Meal => (MEAL_VALUES as readonly string[]).includes(value);

/** Stored JSON is checked before use, like any outside data. */
const photoBadgesSchema = z
  .array(z.object({ label: z.string(), icon: z.enum(BADGE_ICON_VALUES), tone: z.enum(["brand", "green"]) }))
  .catch([]);
const pointSchema = z.object({ title: z.string(), text: z.string() });
const pointsSchema = z.array(pointSchema).catch([]);
const packingGroupsSchema = z.array(z.object({ title: z.string(), icon: z.enum(PACKING_ICON_VALUES), items: z.array(pointSchema) })).catch([]);
const faqsSchema = z
  .array(z.object({ title: z.string(), icon: z.enum(FAQ_ICON_VALUES), items: z.array(z.object({ question: z.string(), answer: richTextDocSchema })) }))
  .catch([]);
// Known keys only: a section taken off the page (e.g. "differentiators", 2026-11-02) must not turn the others back on.
const isSharedSectionKey = (key: string): key is SharedSectionKey => (SHARED_SECTION_KEYS as readonly string[]).includes(key);
const sharedSectionsSchema = z
  .array(z.string())
  .catch([])
  .transform((keys) => keys.filter(isSharedSectionKey));
const sectionOrderSchema = z.array(z.string()).catch([]).transform(orderTrekSections);
const richTextSchema = richTextDocSchema.catch(EMPTY_RICH_TEXT);
const knowTopicsSchema = z
  .array(
    z.object({
      icon: z.enum(KNOW_ICON_VALUES),
      title: z.string(),
      body: richTextSchema,
      note: z.string(),
      photoId: z.string().nullable(),
      videoId: z.string().nullable(),
    }),
  )
  .catch([]);
const videosSchema = z.array(z.object({ youtubeId: z.string(), inGallery: z.boolean(), inGuide: z.boolean() })).catch([]);

/** videoTitles: the library's titles by YouTube id (a trek keeps only the id). */
const toTrek = (row: TrekQueryRow, regionNames: Map<string, string>, videoTitles: Map<string, string>): Trek => {
  const [text] = row.trek_translations;
  return {
    id: row.id,
    siteId: row.site_id,
    updatedAt: row.updated_at,
    regionName: regionNames.get(row.region_id) ?? "",
    routeRegionNames: toRouteRegionIds(row.trek_regions).map((id) => regionNames.get(id) ?? ""),
    priceFromUsd: row.price_from_usd,
    photos: {
      cover: row.cover ? toPhoto(row.cover) : null,
      gallery: [...row.trek_photos].sort((a, b) => a.position - b.position).map((item) => toPhoto(item.photo)),
    },
    name: text.name,
    slug: row.slug,
    regionId: row.region_id,
    status: row.status,
    difficulty: row.difficulty,
    grade: row.grade,
    days: row.days,
    maxAltitudeM: row.max_altitude_m,
    distanceKm: row.distance_km,
    seasons: row.seasons,
    tags: row.tags,
    isPopular: row.is_popular,
    listPosition: row.list_position,
    summary: text.summary,
    cardBadge: text.card_badge,
    photoBadges: photoBadgesSchema.parse(text.photo_badges),
    startFinish: text.start_finish,
    dailyWalking: text.daily_walking,
    guideRatio: text.guide_ratio,
    seasonLabel: text.season_label,
    accommodation: text.accommodation,
    transport: text.transport,
    introduction: richTextSchema.parse(text.introduction),
    introPhoto: row.intro ? toPhoto(row.intro) : null,
    highlightsHeading: text.highlights_heading,
    highlights: pointsSchema.parse(text.highlights),
    suitabilityIntro: text.suitability_intro,
    suitabilityPoints: pointsSchema.parse(text.suitability_points),
    itineraryIntro: richTextSchema.parse(text.itinerary_intro),
    itinerary: toItinerary(row.trek_days),
    included: pointsSchema.parse(text.included),
    excluded: pointsSchema.parse(text.excluded),
    mealBudgetMinUsd: row.meal_budget_min_usd,
    mealBudgetMaxUsd: row.meal_budget_max_usd,
    mealTrailTips: pointsSchema.parse(text.meal_trail_tips),
    mealTeahouseNotes: pointsSchema.parse(text.meal_teahouse_notes),
    groupPrices: toGroupPrices(row.trek_group_prices),
    mapPlace: row.map_place,
    myMapsId: row.my_maps_id,
    packingLine: richTextSchema.parse(text.packing_line),
    packingGroups: packingGroupsSchema.parse(text.packing_groups),
    faqs: faqsSchema.parse(text.faqs),
    headline: text.headline,
    shortName: text.short_name,
    seoKeyword: text.seo_keyword,
    seoTitle: text.seo_title,
    seoDescription: text.seo_description,
    sharePhoto: text.share ? toPhoto(text.share) : null,
    canonicalPath: text.canonical_path,
    hideFromGoogle: text.hide_from_google,
    hiddenSharedSections: sharedSectionsSchema.parse(row.hidden_shared_sections),
    sectionOrder: sectionOrderSchema.parse(row.section_order),
    guidesIntro: text.guides_intro,
    currentSeason: text.current_season,
    trailUpdate: text.trail_update ?? "",
    trailUpdateOn: text.trail_update_on ?? "",
    category: text.category,
    protectedArea: text.protected_area,
    daysNote: text.days_note,
    highPoint: text.high_point,
    optionalHighPoint: text.optional_high_point,
    optionalHighPointM: row.optional_high_point_m,
    monthRatings: row.month_ratings,
    activity: text.activity,
    introHeading: text.intro_heading,
    overviewHeading: text.overview_heading,
    regionsHeading: text.regions_heading,
    suitabilityHeading: text.suitability_heading,
    itineraryHeading: text.itinerary_heading,
    routeLine: text.route_line,
    inclusionsHeading: text.inclusions_heading,
    guidesHeading: text.guides_heading,
    elevationHeading: text.elevation_heading,
    elevationNote: text.elevation_note,
    routeMapHeading: text.route_map_heading,
    routeMapLine: richTextSchema.parse(text.route_map_line),
    monthsLine: richTextSchema.parse(text.months_line),
    trekStart: text.trek_start,
    trekEnd: text.trek_end,
    pricingHeading: text.pricing_heading,
    pricingIntro: text.pricing_intro,
    packingHeading: text.packing_heading,
    knowHeading: text.know_heading,
    knowIntro: text.know_intro,
    knowTopics: knowTopicsSchema.parse(text.know_topics),
    faqHeading: text.faq_heading,
    similarHeading: text.similar_heading,
    similarIntro: text.similar_intro,
    videos: videosSchema.parse(text.videos).map((video) => ({ ...video, title: videoTitles.get(video.youtubeId) ?? "" })),
    reviewVideos: toReviewVideos(row.trek_review_videos ?? [], videoTitles),
    pdfMapPath: row.pdf_map_path,
    gpxTrackPath: row.gpx_track_path,
    guideIds: [...row.trek_guides].sort((a, b) => a.position - b.position).map((item) => item.guide_id),
    routeRegionIds: toRouteRegionIds(row.trek_regions),
    similarTrekIds: [...row.trek_similar].sort((a, b) => a.position - b.position).map((item) => item.similar_trek_id),
    articleIds: [...row.trek_articles].sort((a, b) => a.position - b.position).map((item) => item.article_id),
  };
};

/** The regions a trek can belong to, A–Z (English names), with their best months. Once per request. */
export const listRegionOptions = cache(async (): Promise<RegionOption[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("regions")
    .select("id, month_ratings, region_translations!inner(name)")
    .eq("region_translations.locale", REGION_LOCALE);
  if (error) throw new Error(`Could not load regions: ${error.message}`);

  return data
    .map((region) => ({ id: region.id, name: region.region_translations[0]?.name ?? "", monthRatings: region.month_ratings }))
    .sort((a, b) => a.name.localeCompare(b.name));
});

const regionNameMap = async () => new Map((await listRegionOptions()).map((region) => [region.id, region.name]));

/** The website's treks to pick from (as similar treks, a region's featured trek…), but `exceptId`, A–Z. Throws when the database can't be read. */
export const listSimilarTrekOptions = async (siteId: string, exceptId: string | null): Promise<SimilarTrekOption[]> => {
  const [supabase, locale] = await Promise.all([createSupabaseServerClient(), contentLocaleOf(siteId)]);
  const [{ data, error }, regionNames] = await Promise.all([
    supabase
      .from("treks")
      .select(`id, days, difficulty, region_id, cover:photos!treks_cover_photo_id_fkey(${PHOTO_COLUMNS}), trek_translations!inner(name), trek_regions(position, region_id)`)
      .eq("site_id", siteId)
      .eq("trek_translations.locale", locale),
    regionNameMap(),
  ]);
  if (error) throw new Error(`Could not load treks: ${error.message}`);

  return data
    .filter((trek) => trek.id !== exceptId)
    .map((trek) => ({
      id: trek.id,
      name: trek.trek_translations[0]?.name ?? "",
      days: trek.days,
      difficulty: trek.difficulty,
      regionId: trek.region_id,
      regionName: regionNames.get(trek.region_id) ?? "",
      routeRegionIds: toRouteRegionIds(trek.trek_regions),
      cover: trek.cover ? toPhoto(trek.cover) : null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

/** The website's treks with their English text, most recently edited first. Throws when the database can't be read. */
export const listTreks = async (siteId: string): Promise<Trek[]> => {
  const [supabase, locale] = await Promise.all([createSupabaseServerClient(), contentLocaleOf(siteId)]);
  const [{ data, error }, regionNames, videoTitles] = await Promise.all([
    supabase
      .from("treks")
      .select(TREK_COLUMNS)
      .eq("site_id", siteId)
      .eq("trek_translations.locale", locale)
      .eq("trek_days.trek_day_translations.locale", locale)
      .eq("trek_group_prices.trek_group_price_translations.locale", locale)
      .order("updated_at", { ascending: false }),
    regionNameMap(),
    videoTitleMap(),
  ]);
  if (error) throw new Error(`Could not load treks: ${error.message}`);
  return data.map((row) => toTrek(row, regionNames, videoTitles));
};

/** Each text list cut to one row: the one in `language`, else the main language's (the start of a translation). */
const inLanguage = (row: TrekQueryRow, language: SiteLanguage): TrekQueryRow => {
  const pick = <Text extends { locale: string }>(texts: Text[]) => {
    const chosen = texts.find((text) => text.locale === language) ?? texts.find((text) => text.locale !== language);
    return chosen ? [chosen] : [];
  };
  return {
    ...row,
    trek_translations: pick(row.trek_translations),
    trek_days: row.trek_days.map((day) => ({ ...day, trek_day_translations: pick(day.trek_day_translations) })),
    trek_group_prices: row.trek_group_prices.map((price) => ({ ...price, trek_group_price_translations: pick(price.trek_group_price_translations) })),
  };
};

/**
 * One trek, or null when there is none with this id, with its text in `language` (default: the website's main one).
 * In an extra language, text not translated yet comes from the main language, so the editor starts from it. Throws when
 * the database can't be read. Once per request and language.
 */
export const getTrek = cache(async (trekId: string, language?: SiteLanguage): Promise<Trek | null> => {
  const [supabase, mainLanguage] = await Promise.all([createSupabaseServerClient(), currentContentLocale()]);
  const languages = [...new Set([mainLanguage, language ?? mainLanguage])];
  const [{ data, error }, regionNames, videoTitles] = await Promise.all([
    supabase
      .from("treks")
      .select(TREK_COLUMNS)
      .eq("id", trekId)
      .in("trek_translations.locale", languages)
      .in("trek_days.trek_day_translations.locale", languages)
      .in("trek_group_prices.trek_group_price_translations.locale", languages)
      .maybeSingle(),
    regionNameMap(),
    videoTitleMap(),
  ]);
  if (error) throw new Error(`Could not load trek ${trekId}: ${error.message}`);
  return data ? toTrek(inLanguage(data, language ?? mainLanguage), regionNames, videoTitles) : null;
});

/**
 * The trek's prices in another currency than its website's (an extra language's, 2026-11-30): each group price and the
 * meal budget as typed in that currency, or empty where nothing is typed yet (the editor then asks for them).
 */
export const withCurrencyPrices = async (trek: Trek, currency: SiteCurrency): Promise<Trek> => {
  const supabase = await createSupabaseServerClient();
  const priceIds = trek.groupPrices.flatMap((price) => (price.id ? [price.id] : []));
  const [amounts, budget] = await Promise.all([
    supabase.from("trek_group_price_amounts").select("price_id, price").eq("currency", currency).in("price_id", priceIds),
    supabase.from("trek_currency_prices").select("meal_budget_min, meal_budget_max").eq("trek_id", trek.id).eq("currency", currency).maybeSingle(),
  ]);
  if (amounts.error) throw new Error(`Could not load the trek's ${currency} prices: ${amounts.error.message}`);
  if (budget.error) throw new Error(`Could not load the trek's ${currency} meal budget: ${budget.error.message}`);
  const amountOf = new Map(amounts.data.map((row) => [row.price_id, row.price]));
  return {
    ...trek,
    groupPrices: trek.groupPrices.map((price) => ({ ...price, priceUsd: price.id ? (amountOf.get(price.id) ?? null) : null })),
    mealBudgetMinUsd: budget.data?.meal_budget_min ?? null,
    mealBudgetMaxUsd: budget.data?.meal_budget_max ?? null,
  };
};

/** The trek's saved files (its printable map and GPS track, null without one), to delete them once a save or a delete no longer points to them. */
export const getTrekFilePaths = async (trekId: string): Promise<string[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("treks").select("pdf_map_path, gpx_track_path").eq("id", trekId).maybeSingle();
  if (error) throw new Error(`Could not load trek ${trekId}: ${error.message}`);
  return [data?.pdf_map_path, data?.gpx_track_path].filter((path): path is string => Boolean(path));
};

export type SaveTrekResult =
  | { ok: true; trekId: string }
  | { ok: false; reason: "slug_taken" | "missing_link" | "not_found" | "forbidden" | "failed" | TranslationSaveFailure };

/** Saving in an extra language: which one, and its address and "Published" switch. */
export type TrekTranslation = { language: SiteLanguage; fields: TranslationFieldsValues };

/**
 * Adds (trekId null) a trek to the website `siteId`, or updates one (it stays on its website), with its text in the website's language
 * and its photos in one transaction (save_trek).
 */
export const saveTrek = async (values: TrekFormValues, trekId: string | null, siteId: string, translation?: TrekTranslation): Promise<SaveTrekResult> => {
  const [supabase, mainLanguage] = await Promise.all([createSupabaseServerClient(), contentLocaleOf(siteId)]);
  const locale = translation?.language ?? mainLanguage;
  const { data, error } = await supabase.rpc("save_trek", {
    p_trek_id: trekId,
    p_locale: locale,
    p_trek: {
      site_id: siteId,
      slug: values.slug,
      region_id: values.regionId,
      status: values.status,
      difficulty: values.difficulty,
      grade: values.grade,
      days: values.days,
      max_altitude_m: values.maxAltitudeM,
      distance_km: values.distanceKm,
      seasons: values.seasons,
      tags: values.tags,
      is_popular: values.isPopular,
      cover_photo_id: values.photos.coverPhotoId,
      intro_photo_id: values.introPhotoId ?? "",
      meal_budget_min_usd: values.mealBudgetMinUsd,
      meal_budget_max_usd: values.mealBudgetMaxUsd,
      map_place: values.mapPlace,
      my_maps_id: values.myMapsId ?? "",
      similar_trek_ids: values.similarTrekIds,
      article_ids: values.articleIds,
      // For a website deployed before it read the whole list: the first pick, as it was.
      featured_article_id: values.articleIds[0] ?? "",
      hidden_shared_sections: values.hiddenSharedSections,
      section_order: values.sectionOrder,
      optional_high_point_m: values.optionalHighPointM,
      month_ratings: values.monthRatings,
      pdf_map_path: values.pdfMapPath ?? "",
      gpx_track_path: values.gpxTrackPath ?? "",
      guide_ids: values.guideIds,
      route_region_ids: values.routeRegionIds,
      review_videos: values.reviewVideos.map((video) => ({
        id: video.id ?? "",
        youtube_id: video.youtubeId,
        cover_photo_id: video.coverPhotoId,
        reviewer_name: video.name,
        country: video.country,
        quote: video.quote,
      })),
    },
    p_text: {
      // An extra language's own address and "Published" (save_trek ignores them for the main language).
      ...(translation && { slug: translation.fields.slug, is_published: translation.fields.isPublished }),
      name: values.name,
      summary: values.summary,
      card_badge: values.cardBadge,
      photo_badges: values.photoBadges,
      start_finish: values.startFinish,
      daily_walking: values.dailyWalking,
      guide_ratio: values.guideRatio,
      season_label: values.seasonLabel,
      accommodation: values.accommodation,
      transport: values.transport,
      introduction: values.introduction,
      highlights_heading: values.highlightsHeading,
      highlights: values.highlights,
      suitability_intro: values.suitabilityIntro,
      suitability_points: values.suitabilityPoints,
      itinerary_intro: values.itineraryIntro,
      included: values.included,
      excluded: values.excluded,
      meal_trail_tips: values.mealTrailTips,
      meal_teahouse_notes: values.mealTeahouseNotes,
      packing_line: values.packingLine,
      packing_groups: values.packingGroups,
      faqs: values.faqs,
      headline: values.headline,
      short_name: values.shortName,
      seo_keyword: values.seoKeyword,
      seo_title: values.seoTitle,
      seo_description: values.seoDescription,
      share_photo_id: values.sharePhotoId ?? "",
      canonical_path: values.canonicalPath,
      hide_from_google: values.hideFromGoogle,
      guides_intro: values.guidesIntro,
      current_season: values.currentSeason,
      trail_update: values.trailUpdate,
      // The day goes with a note only (save_trek clears it without one).
      trail_update_on: values.trailUpdate ? values.trailUpdateOn : "",
      category: values.category,
      protected_area: values.protectedArea,
      days_note: values.daysNote,
      high_point: values.highPoint,
      optional_high_point: values.optionalHighPoint,
      activity: values.activity,
      intro_heading: values.introHeading,
      overview_heading: values.overviewHeading,
      regions_heading: values.regionsHeading,
      suitability_heading: values.suitabilityHeading,
      itinerary_heading: values.itineraryHeading,
      route_line: values.routeLine,
      inclusions_heading: values.inclusionsHeading,
      guides_heading: values.guidesHeading,
      elevation_heading: values.elevationHeading,
      elevation_note: values.elevationNote,
      route_map_heading: values.routeMapHeading,
      route_map_line: values.routeMapLine,
      months_line: values.monthsLine,
      trek_start: values.trekStart,
      trek_end: values.trekEnd,
      pricing_heading: values.pricingHeading,
      pricing_intro: values.pricingIntro,
      packing_heading: values.packingHeading,
      know_heading: values.knowHeading,
      know_intro: values.knowIntro,
      know_topics: values.knowTopics,
      faq_heading: values.faqHeading,
      similar_heading: values.similarHeading,
      similar_intro: values.similarIntro,
      videos: values.videos,
    },
    p_photos: { gallery: values.photos.galleryPhotoIds, details: values.photos.details },
    p_days: values.itinerary.map((day) => ({
      id: day.id ?? "",
      altitude_m: day.altitudeM,
      sleep_altitude_m: day.sleepAltitudeM,
      is_high_point: day.isHighPoint,
      photo_id: day.photoId ?? "",
      meals: day.meals,
      region_id: day.regionId ?? "",
      place: day.place,
      high_place: day.highPlace,
      title: day.title,
      subtitle: day.subtitle,
      duration: day.duration,
      description: day.description,
    })),
    p_prices: values.groupPrices.map((price) => ({
      id: price.id ?? "",
      price_usd: price.priceUsd,
      is_default: price.isDefault,
      label: price.label,
      short_label: price.shortLabel,
      team: price.team,
    })),
    // Fixed departures are retired (tables dropped 2026-12-10); save_trek keeps the parameter and ignores it.
    p_departures: null,
  });

  if (!error) return { ok: true, trekId: data };
  const translationFailure = translationFailureOf(error);
  if (translationFailure) return { ok: false, reason: translationFailure };
  if (error.code === UNIQUE_VIOLATION) return { ok: false, reason: "slug_taken" };
  if (error.code === FOREIGN_KEY_VIOLATION) return { ok: false, reason: "missing_link" };
  if (error.code === NOT_FOUND) return { ok: false, reason: "not_found" };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };

  console.error(`save_trek failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};

export type CopyTrekResult = { ok: true; trekId: string } | { ok: false; reason: "not_found" | "forbidden" | "failed" };

/** Copies one of Travel To Nepal's treks to a region website as a new draft trek, new ids and all (copy_trek). */
export const copyTrek = async (trekId: string, siteId: string): Promise<CopyTrekResult> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("copy_trek", { p_trek_id: trekId, p_site_id: siteId });
  if (!error) return { ok: true, trekId: data };
  if (error.code === NOT_FOUND) return { ok: false, reason: "not_found" };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };

  console.error(`copy_trek failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};
