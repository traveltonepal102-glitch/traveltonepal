import { toSiteCurrency } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { coverImage, personImage } from "@ttn/site-data/images";
import type { WebTrekGuideRow, WebTrekPageRow } from "@ttn/site-data/database.types";
import { googleMapLinks } from "@ttn/site-data/googleMapLinks";
import { certBadgeOf, certificationsOf } from "@ttn/site-data/guideCredentials";
import { firstText } from "@ttn/site-data/rowText";
import { readKnowTopics, readPoints } from "@ttn/site-data/trekPageJson";
import { toRichTextDoc } from "@ttn/ui/lib/richText";

import { languageName } from "@/lib/languageNames";

import { trailIconOf } from "./trailIconOf";
import type { HomeTrek } from "./types";
import { ROW_WORDS } from "./words/rowWords";

/** The words on a guide's photo (the admin's "Badge on the photo") in `language`; "local" names the trek's region, without the word "Region". */
const badgeOf = (badge: WebTrekGuideRow["badge"], region: string, language: SiteLanguage) => {
  const words = ROW_WORDS[language].guideBadges;
  return badge === "local" ? words.local(region.replace(/[\s-]+region$/i, "").replace(/^region\s+/i, "")) : words[badge];
};

/** The trek's guides in the admin's order, their certificates named in `language`; one without a name or role is left out. */
export const toHomeGuideTeam = (rows: readonly WebTrekGuideRow[], region: string, photosBaseUrl: string, language: SiteLanguage): HomeTrek["guides"]["team"] =>
  rows
    .toSorted((a, b) => a.position - b.position)
    .flatMap((row) => {
      const name = firstText(row.name);
      const role = firstText(row.role);
      if (!name || !role) return [];
      return [
        {
          id: row.id,
          name,
          role,
          home: [row.home_village, row.home_district].flatMap((part) => firstText(part) ?? []).join(", ") || region,
          experience: row.years_guiding ? ROW_WORDS[language].experience(row.years_guiding) : "",
          badge: badgeOf(row.badge, region, language),
          certBadge: certBadgeOf(row, language),
          quote: firstText(row.quote) ?? "",
          certifications: certificationsOf(row, language),
          languages: row.languages.flatMap((entry) => firstText(entry) ?? []).map((name) => languageName(name, language)),
          // A portrait: its image text is the guide's name, not where it was taken.
          photo: personImage(row, photosBaseUrl, name),
        },
      ];
    });

/** The map from its My Maps id, else the place; null when the trek has neither. */
type RouteFiles = { pdfUrl?: string; gpxUrl?: string };

export const toHomeRouteMap = (page: WebTrekPageRow, files: RouteFiles, shortName: string, language: SiteLanguage): HomeTrek["routeMap"] => {
  const myMapsId = page.my_maps_id?.trim() || undefined;
  const place = page.map_place?.trim() ?? "";
  if (!myMapsId && !place) return null;
  return { heading: firstText(page.route_map_heading) ?? ROW_WORDS[language].headings.routeMap(shortName), line: toRichTextDoc(page.route_map_line), ...files, ...googleMapLinks({ place, myMapsId }) };
};

/** What meals cost and how they work on the trail; null when the trek says nothing about it. */
export const toHomeMeals = (page: WebTrekPageRow): HomeTrek["meals"] => {
  const trailTips = readPoints(page.meal_trail_tips);
  const teahouseNotes = readPoints(page.meal_teahouse_notes);
  const { meal_budget_min: min, meal_budget_max: max } = page;
  const budget = min && max ? { min, max, currency: toSiteCurrency(page.currency) } : null;
  return budget || trailTips.length || teahouseNotes.length ? { budget, trailTips, teahouseNotes } : null;
};

/** The field guide's topics, each with its photo when it has one; a blank heading in `language`'s words. */
export const toHomeFieldGuide = (page: WebTrekPageRow, trekName: string, photosBaseUrl: string, language: SiteLanguage): HomeTrek["fieldGuide"] => ({
  heading: firstText(page.know_heading) ?? ROW_WORDS[language].headings.fieldGuide(trekName),
  intro: page.know_intro.trim(),
  topics: readKnowTopics(page.know_topics).map(({ title, icon, body, note, photo }) => ({
    icon: trailIconOf(icon),
    title,
    body,
    note,
    photo: photo ? coverImage(photo, photosBaseUrl, title) : undefined,
  })),
});
