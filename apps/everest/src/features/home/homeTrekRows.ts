import { toSiteCurrency } from "@ttn/config/siteLanguage";
import { coverImage } from "@ttn/site-data/images";
import type { SiteImageSource } from "@ttn/site-data/images";
import type { WebTrekGuideRow, WebTrekPageRow, WebTrekPhotoRow, WebTrekRow } from "@ttn/site-data/database.types";
import { firstText } from "@ttn/site-data/rowText";
import { readCoverPhoto, readDays, readFaqGroups, readGroupPrices, readPackingGroups, readPoints } from "@ttn/site-data/trekPageJson";
import { orderTrekSections } from "@ttn/config/trekPageSections";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty, toRichTextDoc } from "@ttn/ui/lib/richText";

import { formatAltitude, formatDays } from "@/lib/format";
import { regionName } from "@/lib/regionName";
import { ROUTES, pagePath } from "@/lib/routes";

import { toHomeFieldGuide, toHomeGuideTeam, toHomeMeals, toHomeRouteMap } from "./homeTrekExtras";
import { topPlaceOf } from "./topPlace";
import { trailIconOf } from "./trailIconOf";
import type { HomeFact, HomeSectionKey, HomeTrek, HomeTrekCard } from "./types";

const DIFFICULTY: Record<WebTrekRow["difficulty"], string> = { easy: "Leicht", moderate: "Mittel", challenging: "Anspruchsvoll", strenuous: "Sehr anspruchsvoll" };

const MONTH_RATINGS: readonly string[] = ["best", "possible", "avoid"];

const isMonthRating = (rating: string): rating is MonthRating => MONTH_RATINGS.includes(rating);

/** The 12 month ratings, or null when they aren't all readable. */
const toMonthRatings = (ratings: readonly string[] | null) => {
  const known = (ratings ?? []).filter(isMonthRating);
  return known.length === 12 ? known : null;
};

export const toTrekCard = (row: WebTrekRow, photosBaseUrl: string, homeSlug: string | null): HomeTrekCard => ({
  slug: row.slug,
  name: row.name,
  summary: row.summary.trim(),
  region: regionName(row.region_name),
  days: row.days,
  difficulty: DIFFICULTY[row.difficulty],
  maxAltitudeM: row.max_altitude_m,
  season: row.season_label.trim(),
  priceFrom: row.price_from,
  currency: toSiteCurrency(row.currency),
  image: coverImage(row, photosBaseUrl, row.name),
  hasPage: row.has_page,
  href: row.slug === homeSlug ? ROUTES.home : pagePath(row.slug),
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

/** Only the facts the admin filled in: the short figures first, then the typed details. */
const toFacts = (summary: WebTrekRow, page: WebTrekPageRow): HomeFact[] => {
  const facts: (Omit<HomeFact, "value"> & { value: string | null | undefined })[] = [
    { kind: "figure", icon: "calendar", label: "Dauer", value: summary.days ? formatDays(summary.days) : "" },
    { kind: "figure", icon: "trend", label: "Schwierigkeit", value: DIFFICULTY[summary.difficulty] },
    { kind: "figure", icon: "mountain", label: "Höchster Punkt", value: summary.max_altitude_m ? formatAltitude(summary.max_altitude_m) : "" },
    { kind: "figure", icon: "route", label: "Strecke", value: page.distance_km ? `${page.distance_km} km` : "" },
    { kind: "detail", icon: "pin", label: "Start/Ziel", value: page.start_finish },
    { kind: "detail", icon: "clock", label: "Gehzeit pro Tag", value: page.daily_walking },
    { kind: "detail", icon: "bed", label: "Unterkunft", value: page.accommodation },
    { kind: "detail", icon: "map", label: "Transport", value: page.transport },
    { kind: "detail", icon: "users", label: "Betreuungsschlüssel", value: page.guide_ratio },
    { kind: "detail", icon: "sun", label: "Beste Reisezeit", value: summary.season_label },
  ];
  return facts.flatMap(({ value, ...fact }) => (value?.trim() ? [{ ...fact, value: value.trim() }] : []));
};

/** The trek editor's order, kept to the sections this design has, that have something to show and the trek doesn't hide. */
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
    route_map: trek.routeMap !== null,
    why_book: shows("why_book"),
    pricing: trek.pricing.prices.length > 0 || trek.months !== null,
    credentials: shows("credentials"),
    reviews: shows("reviews"),
    booking_form: shows("booking_form"),
    packing: trek.packing.groups.length > 0,
    field_guide: trek.fieldGuide.topics.length > 0,
    faq: trek.faq.items.length > 0,
    booking_cta: shows("booking_cta"),
  };
  return orderTrekSections(page.section_order ?? []).flatMap((section) => (hasContent[section] ? [section as HomeSectionKey] : []));
};

export type HomeTrekSource = { summary: WebTrekRow; page: WebTrekPageRow; photos: readonly WebTrekPhotoRow[]; guides: readonly WebTrekGuideRow[] };

/** A trek from its database rows. Blank texts fall back to this design's words, or their section is left out. */
export const toHomeTrek = ({ summary, page, photos, guides }: HomeTrekSource, photosBaseUrl: string, trekFilesBaseUrl: string): HomeTrek => {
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
    topPlace: topPlaceOf({ title: day.title, place: day.place, highPlace: day.high_place, sleepAltitudeM: day.sleep_altitude_m, altitudeM: day.altitude_m }),
    isHighPoint: day.is_high_point,
    place: day.place,
    nightAltitudeM: day.sleep_altitude_m ?? day.altitude_m,
    body: toRichTextDoc(day.description),
    photo: day.photo ? coverImage(day.photo, photosBaseUrl, day.place || day.title) : undefined,
  }));
  // The database only takes pdf-maps/<uuid>.pdf and gpx-tracks/<uuid>.gpx, so the paths are safe to add to the address.
  const pdfMapUrl = page.pdf_map_path ? `${trekFilesBaseUrl}/${page.pdf_map_path}` : undefined;
  const gpxUrl = page.gpx_track_path ? `${trekFilesBaseUrl}/${page.gpx_track_path}` : undefined;
  const currency = toSiteCurrency(page.currency);
  const prices = readGroupPrices(page.group_prices).map((price) => ({ label: price.label, shortLabel: price.short_label, price: price.price, currency, team: price.team, isDefault: price.is_default }));

  const trek: Omit<HomeTrek, "sections"> = {
    slug: summary.slug,
    name: summary.name,
    shortName,
    days: summary.days ?? days.length,
    difficulty: DIFFICULTY[summary.difficulty],
    place: firstText(page.protected_area) ?? regionName(summary.region_name),
    photos: toPhotos(summary, photos, photosBaseUrl),
    facts: toFacts(summary, page),
    pdfMapUrl,
    intro: { heading: firstText(page.intro_heading, page.overview_heading) ?? `${shortName} im Überblick`, body: toRichTextDoc(page.introduction), photo: introPhoto ? coverImage(introPhoto, photosBaseUrl, shortName) : undefined },
    highlights: { heading: firstText(page.highlights_heading) ?? "Was dir in Erinnerung bleibt", points: readPoints(page.highlights) },
    suitability: { heading: firstText(page.suitability_heading) ?? `Ist der ${shortName} das Richtige für dich?`, intro: page.suitability_intro.trim(), points: readPoints(page.suitability_points) },
    itinerary: { heading: firstText(page.itinerary_heading) ?? "Reiseverlauf Tag für Tag", intro: toRichTextDoc(page.itinerary_intro), days, showsCustomization: !page.hidden_shared_sections.includes("customization") },
    pricing: { heading: firstText(page.pricing_heading) ?? "Preise für deine Gruppe", intro: page.pricing_intro.trim(), prices },
    guides: { heading: firstText(page.guides_heading) ?? "Lerne deinen Guide kennen", intro: page.guides_intro.trim(), team: toHomeGuideTeam(guides, summary.region_name, photosBaseUrl) },
    inclusions: { heading: firstText(page.inclusions_heading) ?? "Im Preis enthalten", included: readPoints(page.included), excluded: readPoints(page.excluded) },
    meals: page.hidden_shared_sections.includes("meals") ? null : toHomeMeals(page),
    routeMap: toHomeRouteMap(page, { pdfUrl: pdfMapUrl, gpxUrl }, shortName),
    months: ratings && { heading: `Beste Reisemonate für den ${shortName}`, line: toRichTextDoc(page.months_line), ratings },
    packing: { heading: firstText(page.packing_heading) ?? "Packliste", line: toRichTextDoc(page.packing_line), groups: readPackingGroups(page.packing_groups).map(({ title, items }) => ({ title, items })) },
    fieldGuide: toHomeFieldGuide(page, summary.name, photosBaseUrl),
    faq: {
      heading: firstText(page.faq_heading) ?? `Fragen zum ${shortName}`,
      items: faqGroups.flatMap((group) => group.items),
      groups: faqGroups,
    },
  };
  return { ...trek, sections: toSections(page, trek) };
};
