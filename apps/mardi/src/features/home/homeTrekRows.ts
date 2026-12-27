import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { coverImage } from "@ttn/site-data/images";
import type { WebTrekGuideRow, WebTrekPageRow, WebTrekPhotoRow, WebTrekRow } from "@ttn/site-data/database.types";
import { firstText } from "@ttn/site-data/rowText";
import { readDays, readFaqGroups, readGroupPrices, readPackingGroups, readPoints } from "@ttn/site-data/trekPageJson";
import { orderTrekSections } from "@ttn/config/trekPageSections";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty, toRichTextDoc } from "@ttn/ui/lib/richText";

import { formatAltitude, formatDays } from "@/lib/format";
import { difficultyLabel } from "@/lib/i18n/sharedWords";
import { pagePath, routesOf } from "@/lib/routes";

import { toHomeFieldGuide, toHomeGuideTeam, toHomeMeals, toHomeRouteMap } from "./homeTrekExtras";
import { topPlaceOf } from "./topPlace";
import { trailIconOf } from "./trailIconOf";
import type { HomeDay, HomeFact, HomeSectionKey, HomeTrek, HomeTrekCard, PlacedPhoto } from "./types";
import { ROW_WORDS } from "./words/rowWords";

const MONTH_RATINGS: readonly string[] = ["best", "possible", "avoid"];

const isMonthRating = (rating: string): rating is MonthRating => MONTH_RATINGS.includes(rating);

/** The 12 month ratings, or null when they aren't all readable. */
const toMonthRatings = (ratings: readonly string[] | null) => {
  const known = (ratings ?? []).filter(isMonthRating);
  return known.length === 12 ? known : null;
};

/** A trek's card on a page in `language` (its words; the trek's own text is in `row.locale`, the language it links to). */
export const toTrekCard = (row: WebTrekRow, photosBaseUrl: string, homeSlug: string | null, language: SiteLanguage): HomeTrekCard => ({
  slug: row.slug,
  mainSlug: row.main_slug,
  currency: row.currency,
  language: row.locale,
  name: row.name,
  summary: row.summary.trim(),
  region: row.region_name,
  days: row.days,
  difficulty: difficultyLabel(row.difficulty, language),
  maxAltitudeM: row.max_altitude_m,
  season: row.season_label.trim(),
  seasons: row.seasons,
  priceFromUsd: row.price_from,
  badge: row.card_badge.trim(),
  image: coverImage(row, photosBaseUrl, row.name),
  hasPage: row.has_page,
  isPopular: row.is_popular,
  level: row.difficulty,
  href: row.main_slug === homeSlug ? routesOf(row.locale).home : pagePath(row.slug, row.locale),
});

/** A row's photo with its place, for the caption chips. */
const placedPhoto = (row: WebTrekRow | WebTrekPhotoRow, photosBaseUrl: string, subject: string): PlacedPhoto | undefined => {
  const photo = coverImage(row, photosBaseUrl, subject);
  return photo && { ...photo, place: row.cover_place?.trim() || undefined };
};

/** The cover first, then the gallery in the admin's order. */
const toPhotos = (summary: WebTrekRow, rows: readonly WebTrekPhotoRow[], photosBaseUrl: string): PlacedPhoto[] => {
  const cover = placedPhoto(summary, photosBaseUrl, summary.name);
  const gallery = rows
    .filter((row) => row.cover_id !== summary.cover_id)
    .toSorted((a, b) => a.position - b.position)
    .flatMap((row) => placedPhoto(row, photosBaseUrl, summary.name) ?? []);
  return [...(cover ? [cover] : []), ...gallery];
};

/** "Moderate · grade 3 of 5" ("Mittel · Grad 3 von 5"), or the words alone without a grade. */
const difficultyText = (difficulty: string, grade: number | null, language: SiteLanguage) => (grade ? ROW_WORDS[language].grade(difficulty, grade) : difficulty);

type FactSource = { days: number; difficulty: string; grade: number | null; season: string; language: SiteLanguage };

/**
 * The facts table beside the booking card (design: V2Home `.facts`), in the design's order: only those the admin
 * filled in (or the trek's own numbers give).
 */
const toFacts = (summary: WebTrekRow, page: WebTrekPageRow, { days, difficulty, grade, season, language }: FactSource): HomeFact[] => {
  const words = ROW_WORDS[language];
  const labels = words.facts;
  const facts: { icon: HomeFact["icon"]; label: string; value: string | null | undefined }[] = [
    { icon: "clock", label: labels.duration, value: days ? formatDays(days, language) : "" },
    { icon: "bars", label: labels.difficulty, value: difficultyText(difficulty, grade, language) },
    { icon: "mountain", label: labels.maxAltitude, value: summary.max_altitude_m ? formatAltitude(summary.max_altitude_m, language) : "" },
    { icon: "pin", label: labels.startFinish, value: page.start_finish },
    { icon: "home", label: labels.accommodation, value: page.accommodation },
    { icon: "car", label: labels.transport, value: page.transport },
    { icon: "users", label: labels.guideRatio, value: page.guide_ratio },
    { icon: "sun", label: labels.bestSeason, value: season },
    { icon: "distance", label: labels.distance, value: page.distance_km ? words.kilometres(page.distance_km) : "" },
    { icon: "leaf", label: labels.protectedArea, value: page.protected_area },
  ];
  return facts.flatMap(({ icon, label, value }) => (value?.trim() ? [{ icon, label, value: value.trim() }] : []));
};

/** The trek's grade from 1 to 5, null when it isn't one. */
const toGrade = (grade: number | null | undefined) => (grade && Number.isInteger(grade) && grade >= 1 && grade <= 5 ? grade : null);

/**
 * The trek editor's order, kept to the sections this design has, that have something to show and the trek doesn't hide.
 * The reviews' place always stays: it holds the trek's video reviews too, and hiding "reviews" hides only the Google
 * reviews (`showsGoogleReviews`, decided 2026-12-03).
 */
const toSections = (page: WebTrekPageRow, trek: Omit<HomeTrek, "sections">): HomeSectionKey[] => {
  const shows = (section: string) => !page.hidden_shared_sections.includes(section);
  const hasContent: Partial<Record<string, boolean>> = {
    intro: !isRichTextEmpty(trek.intro.body),
    founder: shows("founder"),
    consultation: shows("consultation"),
    highlights: trek.highlights.points.length > 0,
    suitability: trek.suitability.points.length > 0,
    itinerary: trek.itinerary.days.length > 0,
    guides: trek.guides.team.length > 0,
    inclusions: trek.inclusions.included.length + trek.inclusions.excluded.length > 0,
    // The altitude profile is part of the itinerary: the route map section is the map.
    route_map: trek.routeMap !== null,
    why_book: shows("why_book"),
    pricing: trek.pricing.prices.length > 0 || trek.months !== null,
    credentials: shows("credentials"),
    reviews: true,
    booking_form: shows("booking_form"),
    packing: trek.packing.groups.some((group) => group.items.length > 0),
    field_guide: trek.fieldGuide.topics.length > 0,
    faq: trek.faq.items.length > 0,
    booking_cta: shows("booking_cta"),
  };
  return orderTrekSections(page.section_order ?? []).flatMap((section) => (hasContent[section] ? [section as HomeSectionKey] : []));
};

export type HomeTrekSource = { summary: WebTrekRow; page: WebTrekPageRow; photos: readonly WebTrekPhotoRow[]; guides: readonly WebTrekGuideRow[] };

/** A trek from its database rows, for a page in `language`. Blank texts fall back to this design's words, or their section is left out. */
export const toHomeTrek = ({ summary, page, photos, guides }: HomeTrekSource, photosBaseUrl: string, trekFilesBaseUrl: string, language: SiteLanguage): HomeTrek => {
  const shortName = firstText(page.short_name) ?? summary.name;
  const faqGroups = readFaqGroups(page.faqs).map((group) => ({ title: group.title, icon: trailIconOf(group.icon), items: group.items.map(({ question, body, answer }) => ({ question, body, answer })) }));
  const ratings = toMonthRatings(page.region_month_ratings);
  const dayRows = readDays(page.days);
  // "High point of the trek" goes on the day that climbs highest, worked out from the altitudes.
  const highestDay = dayRows.reduce((highest, day, index) => (day.altitude_m > (dayRows[highest]?.altitude_m ?? -Infinity) ? index : highest), 0);
  const days = dayRows.map((day, index): HomeDay => ({
    number: index + 1,
    title: day.title,
    subtitle: day.subtitle,
    duration: day.duration || undefined,
    altitudeM: day.altitude_m,
    topPlace: topPlaceOf({ title: day.title, place: day.place, highPlace: day.high_place, sleepAltitudeM: day.sleep_altitude_m }),
    isHighPoint: index === highestDay,
    place: day.place,
    nightAltitudeM: day.sleep_altitude_m ?? day.altitude_m,
    highPlace: day.high_place.trim() || undefined,
    body: toRichTextDoc(day.description),
    photo: day.photo ? coverImage(day.photo, photosBaseUrl, day.place || day.title) : undefined,
  }));
  // The database only takes pdf-maps/<uuid>.pdf and gpx-tracks/<uuid>.gpx, so the paths are safe to add to the address.
  const pdfMapUrl = page.pdf_map_path ? `${trekFilesBaseUrl}/${page.pdf_map_path}` : undefined;
  const gpxUrl = page.gpx_track_path ? `${trekFilesBaseUrl}/${page.gpx_track_path}` : undefined;
  const prices = readGroupPrices(page.group_prices).map((price) => ({ label: price.label, shortLabel: price.short_label, priceUsd: price.price, team: price.team, isDefault: price.is_default }));

  const difficulty = difficultyLabel(summary.difficulty, language);
  const grade = toGrade(page.grade);
  const season = summary.season_label.trim();
  const totalDays = summary.days ?? days.length;
  const headings = ROW_WORDS[language].headings;

  const trek: Omit<HomeTrek, "sections"> = {
    slug: summary.slug,
    mainSlug: summary.main_slug,
    showsGoogleReviews: !page.hidden_shared_sections.includes("reviews"),
    name: summary.name,
    shortName,
    days: totalDays,
    difficulty,
    grade,
    maxAltitudeM: summary.max_altitude_m,
    highPoint: page.high_point?.trim() ?? "",
    season,
    place: firstText(page.protected_area, summary.region_name) ?? "",
    photos: toPhotos(summary, photos, photosBaseUrl),
    facts: toFacts(summary, page, { days: totalDays, difficulty, grade, season, language }),
    pdfMapUrl,
    intro: { heading: firstText(page.intro_heading, page.overview_heading) ?? headings.intro, body: toRichTextDoc(page.introduction) },
    highlights: { heading: firstText(page.highlights_heading) ?? headings.highlights, points: readPoints(page.highlights) },
    suitability: { heading: firstText(page.suitability_heading) ?? headings.suitability(shortName), intro: page.suitability_intro.trim(), points: readPoints(page.suitability_points) },
    itinerary: { heading: headings.itinerary(days.length, firstText(page.itinerary_heading) ?? headings.itineraryDefault), intro: toRichTextDoc(page.itinerary_intro), days, showsCustomization: !page.hidden_shared_sections.includes("customization") },
    pricing: { heading: firstText(page.pricing_heading) ?? headings.pricing, intro: page.pricing_intro.trim(), prices },
    currency: page.currency,
    guides: { heading: firstText(page.guides_heading) ?? headings.guides, intro: page.guides_intro.trim(), team: toHomeGuideTeam(guides, summary.region_name, photosBaseUrl, language) },
    inclusions: { heading: firstText(page.inclusions_heading) ?? headings.inclusions, included: readPoints(page.included), excluded: readPoints(page.excluded) },
    meals: page.hidden_shared_sections.includes("meals") ? null : toHomeMeals(page),
    routeMap: toHomeRouteMap(page, { pdfUrl: pdfMapUrl, gpxUrl }, shortName, language),
    months: ratings && { heading: headings.months, line: toRichTextDoc(page.months_line), ratings },
    packing: { heading: firstText(page.packing_heading) ?? headings.packing, line: toRichTextDoc(page.packing_line), groups: readPackingGroups(page.packing_groups).map(({ title, icon, items }) => ({ title, icon: trailIconOf(icon), items })) },
    fieldGuide: toHomeFieldGuide(page, summary.name, photosBaseUrl, language),
    faq: {
      heading: firstText(page.faq_heading) ?? headings.faq(shortName),
      items: faqGroups.flatMap((group) => group.items),
      groups: faqGroups,
    },
    similar: { heading: page.similar_heading.trim(), intro: page.similar_intro.trim(), mainSlugs: page.similar_slugs },
  };
  return { ...trek, sections: toSections(page, trek) };
};
