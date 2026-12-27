import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { coverImage } from "@ttn/site-data/images";
import type { SiteImageSource } from "@ttn/site-data/images";
import type { WebTrekGuideRow, WebTrekPageRow, WebTrekPhotoRow, WebTrekRow } from "@ttn/site-data/database.types";
import { firstText } from "@ttn/site-data/rowText";
import { readCoverPhoto, readDays, readFaqGroups, readGroupPrices, readPackingGroups, readPoints } from "@ttn/site-data/trekPageJson";
import { orderTrekSections } from "@ttn/config/trekPageSections";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty, toRichTextDoc } from "@ttn/ui/lib/richText";

import { formatAltitude, formatDays } from "@/lib/format";
import { difficultyLabel } from "@/lib/i18n/sharedWords";
import { pagePath, routesOf } from "@/lib/routes";

import { toHomeFieldGuide, toHomeGuideTeam, toHomeMeals, toHomeRouteMap } from "./homeTrekExtras";
import { topPlaceOf } from "./topPlace";
import { trailIconOf } from "./trailIconOf";
import { toHomeTrekTop } from "./trekTop";
import type { HomeFact, HomeSectionKey, HomeTrek, HomeTrekCard } from "./types";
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
  image: coverImage(row, photosBaseUrl, row.name),
  hasPage: row.has_page,
  isPopular: row.is_popular,
  level: row.difficulty,
  href: row.main_slug === homeSlug ? routesOf(row.locale).home : pagePath(row.slug, row.locale),
});

/** The cover first, then the gallery in the admin's order. */
const toPhotos = (summary: WebTrekRow, rows: readonly WebTrekPhotoRow[], photosBaseUrl: string) => {
  const cover = coverImage(summary, photosBaseUrl, summary.name);
  const gallery = rows
    .filter((row) => row.cover_id !== summary.cover_id)
    .toSorted((a, b) => a.position - b.position)
    .flatMap((row) => coverImage(row, photosBaseUrl, summary.name) ?? []);
  return [...(cover ? [cover] : []), ...gallery] satisfies SiteImageSource[];
};

/** Only the facts the admin filled in. */
const toFacts = (summary: WebTrekRow, page: WebTrekPageRow, language: SiteLanguage): HomeFact[] => {
  const labels = ROW_WORDS[language].facts;
  const facts: { icon: HomeFact["icon"]; label: string; value: string | null | undefined }[] = [
    { icon: "calendar", label: labels.duration, value: summary.days ? formatDays(summary.days, language) : "" },
    { icon: "trend", label: labels.difficulty, value: difficultyLabel(summary.difficulty, language) },
    { icon: "mountain", label: labels.highestPoint, value: summary.max_altitude_m ? formatAltitude(summary.max_altitude_m, language) : "" },
    { icon: "route", label: labels.startFinish, value: page.start_finish },
    { icon: "trend", label: labels.distance, value: page.distance_km ? `${page.distance_km} km` : "" },
    { icon: "clock", label: labels.walking, value: page.daily_walking },
    { icon: "bed", label: labels.stay, value: page.accommodation },
    { icon: "map", label: labels.transport, value: page.transport },
    { icon: "users", label: labels.guideRatio, value: page.guide_ratio },
    { icon: "sun", label: labels.bestSeason, value: summary.season_label },
  ];
  return facts.flatMap(({ icon, label, value }) => (value?.trim() ? [{ icon, label, value: value.trim() }] : []));
};

/** The trek editor's order, kept to the sections this design has, that have something to show and the trek doesn't hide. */
const toSections = (page: WebTrekPageRow, trek: Omit<HomeTrek, "sections">): HomeSectionKey[] => {
  const shows = (section: string) => !page.hidden_shared_sections.includes(section);
  const hasContent: Partial<Record<HomeSectionKey, boolean>> = {
    intro: !isRichTextEmpty(trek.intro.body) || trek.highlights.points.length > 0,
    founder: shows("founder"),
    consultation: shows("consultation"),
    suitability: trek.suitability.points.length > 0,
    itinerary: trek.itinerary.days.length > 0,
    guides: trek.guides.team.length > 0,
    inclusions: trek.inclusions.included.length + trek.inclusions.excluded.length > 0,
    // The map card also holds the altitude profile and photos from the trail: shown with a map or a day-by-day plan.
    route_map: trek.routeMap !== null || trek.itinerary.days.length > 1,
    // The price is the card beside the sections; this block is the best months.
    pricing: trek.months !== null,
    // The reviews' place always stays: it holds the trek's video reviews too (hiding "reviews" hides only Google's).
    reviews: true,
    field_guide: trek.fieldGuide.topics.length > 0 || trek.packing.groups.length > 0,
    faq: trek.faq.items.length > 0,
    similar: shows("similar"),
    booking_cta: shows("booking_cta"),
  };
  return orderTrekSections(page.section_order ?? []).flatMap((section) => (hasContent[section as HomeSectionKey] ? [section as HomeSectionKey] : []));
};

export type HomeTrekSource = { summary: WebTrekRow; page: WebTrekPageRow; photos: readonly WebTrekPhotoRow[]; guides: readonly WebTrekGuideRow[] };

/** A trek from its database rows, for a page in `language`. Blank texts fall back to this design's words, or their section is left out. */
export const toHomeTrek = ({ summary, page, photos, guides }: HomeTrekSource, photosBaseUrl: string, trekFilesBaseUrl: string, language: SiteLanguage): HomeTrek => {
  const words = ROW_WORDS[language].headings;
  const shortName = firstText(page.short_name) ?? summary.name;
  const faqGroups = readFaqGroups(page.faqs).map((group) => ({ title: group.title, icon: trailIconOf(group.icon), items: group.items.map(({ question, body, answer }) => ({ question, body, answer })) }));
  const ratings = toMonthRatings(page.region_month_ratings);
  const introPhoto = readCoverPhoto(page.intro_photo);
  const days = readDays(page.days).map((day, index) => ({
    number: index + 1,
    title: day.title,
    subtitle: day.subtitle,
    duration: day.duration || undefined,
    altitudeM: day.altitude_m,
    topPlace: topPlaceOf({ title: day.title, place: day.place, highPlace: day.high_place, sleepAltitudeM: day.sleep_altitude_m }),
    isHighPoint: day.is_high_point,
    place: day.place,
    nightAltitudeM: day.sleep_altitude_m ?? day.altitude_m,
    body: toRichTextDoc(day.description),
    photo: day.photo ? coverImage(day.photo, photosBaseUrl, day.place || day.title) : undefined,
  }));
  // The database only takes pdf-maps/<uuid>.pdf and gpx-tracks/<uuid>.gpx, so the paths are safe to add to the address.
  const pdfMapUrl = page.pdf_map_path ? `${trekFilesBaseUrl}/${page.pdf_map_path}` : undefined;
  const gpxUrl = page.gpx_track_path ? `${trekFilesBaseUrl}/${page.gpx_track_path}` : undefined;
  const prices = readGroupPrices(page.group_prices).map((price) => ({ label: price.label, shortLabel: price.short_label, priceUsd: price.price, team: price.team, isDefault: price.is_default }));

  const trek: Omit<HomeTrek, "sections"> = {
    slug: summary.slug,
    mainSlug: summary.main_slug,
    showsGoogleReviews: !page.hidden_shared_sections.includes("reviews"),
    name: summary.name,
    shortName,
    days: summary.days ?? days.length,
    difficulty: difficultyLabel(summary.difficulty, language),
    place: firstText(page.protected_area, summary.region_name) ?? "",
    photos: toPhotos(summary, photos, photosBaseUrl),
    facts: toFacts(summary, page, language),
    top: toHomeTrekTop(summary, page, days, language),
    pdfMapUrl,
    intro: { heading: firstText(page.intro_heading, page.overview_heading) ?? words.intro(shortName), body: toRichTextDoc(page.introduction), photo: introPhoto ? coverImage(introPhoto, photosBaseUrl, shortName) : undefined },
    highlights: { heading: firstText(page.highlights_heading) ?? words.highlights, points: readPoints(page.highlights) },
    suitability: { heading: firstText(page.suitability_heading) ?? words.suitability(shortName), intro: page.suitability_intro.trim(), points: readPoints(page.suitability_points) },
    itinerary: { heading: words.itinerary(days.length, firstText(page.itinerary_heading) ?? words.itineraryDefault), intro: toRichTextDoc(page.itinerary_intro), days, showsCustomization: !page.hidden_shared_sections.includes("customization") },
    pricing: { heading: firstText(page.pricing_heading) ?? words.pricing, intro: page.pricing_intro.trim(), prices },
    currency: page.currency,
    guides: { heading: firstText(page.guides_heading) ?? words.guides, intro: page.guides_intro.trim(), team: toHomeGuideTeam(guides, summary.region_name, photosBaseUrl, language) },
    inclusions: { heading: firstText(page.inclusions_heading) ?? words.inclusions, included: readPoints(page.included), excluded: readPoints(page.excluded) },
    meals: page.hidden_shared_sections.includes("meals") ? null : toHomeMeals(page),
    routeMap: toHomeRouteMap(page, { pdfUrl: pdfMapUrl, gpxUrl }, shortName, language),
    months: ratings && { heading: words.months(shortName), line: toRichTextDoc(page.months_line), ratings },
    packing: { heading: firstText(page.packing_heading) ?? words.packing, line: toRichTextDoc(page.packing_line), groups: readPackingGroups(page.packing_groups).map(({ title, items }) => ({ title, items })) },
    fieldGuide: toHomeFieldGuide(page, summary.name, photosBaseUrl, language),
    faq: {
      heading: firstText(page.faq_heading) ?? words.faq(shortName),
      items: faqGroups.flatMap((group) => group.items),
      groups: faqGroups,
    },
    similar: { heading: page.similar_heading.trim(), intro: page.similar_intro.trim(), mainSlugs: page.similar_slugs },
  };
  return { ...trek, sections: toSections(page, trek) };
};
