import "server-only";
import { byTrekListOrder } from "@ttn/site-data/listOrder";
import { latestOf, toPageDates } from "@ttn/site-data/pageDates";
import { photoShareUrl } from "@ttn/ui/lib/photos";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl, trekFilesPublicBaseUrl } from "@/env";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

import { toHomeAdventures, toHomeCompany } from "../homeCompanyRows";
import { toAllGuides, toHomeReviews, toHomeTop, toLatestGuides, toTrekPageGuides } from "../homeRows";
import { toHomeTrek } from "../homeTrekRows";
import { toTrekCard } from "../trekCardRows";
import type { HomeData } from "../types";
import { check, readTrekRows } from "./trekRowsRepository";

/**
 * Everything the home page shows in the page's language, read once and cached per language. What isn't translated yet
 * comes in the main language (its cards then link to the main language's pages). Throws when the database can't be
 * read (a failed refresh keeps the last good page). The website's rows only: the client says which website is asking.
 */
export const getHomeData = async (): Promise<HomeData> => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.treks, CACHE_TAGS.travelGuides, CACHE_TAGS.trekkingGuides, CACHE_TAGS.reviews, CACHE_TAGS.settings, CACHE_TAGS.adventures);
  cacheLife(DATABASE_CACHE_LIFE);

  const client = createDatabaseClient();
  const languages = readLanguagesFor(language);
  const [site, pages, treks, reviews, guides, adventures, adventureSection] = await Promise.all([
    client.from("web_site").select("*").single(),
    client.from("web_site_pages").select("*").in("slug", ["home", "about"]).in("locale", languages),
    client.from("web_treks").select("*").in("locale", languages),
    client.from("web_reviews").select("*"),
    client.from("web_travel_guides").select("*").in("locale", languages),
    client.from("web_adventures").select("*"),
    client.from("web_adventure_section").select("*").maybeSingle(),
  ]);
  if (adventureSection.error) throw new Error(`Could not load the adventures' words: ${adventureSection.error.message}`);
  const siteRow = check(site, "the website");
  const pageRows = pickLanguage(check(pages, "the home page"), language, (row) => row.slug);
  const pageRow = pageRows.find((row) => row.slug === "home");
  if (!pageRow) throw new Error("Could not load the home page: nothing found");
  const aboutRow = pageRows.find((row) => row.slug === "about") ?? null;
  const trekRows = pickLanguage(check(treks, "the treks"), language, (row) => row.main_slug);
  const guideRows = pickLanguage(check(guides, "the travel guides"), language, (row) => row.main_slug);

  // web_site names the main trek by its main slug; its page in this language is at its address here.
  const homeSlug = siteRow.home_trek_slug;
  const summary = trekRows.find((row) => row.main_slug === homeSlug);
  const homeRows = homeSlug && summary ? await readTrekRows(summary.slug, summary.locale) : null;
  const top = toHomeTop(pageRow, photosPublicBaseUrl, language);
  const allGuides = toAllGuides(guideRows, photosPublicBaseUrl, language);
  const shareId = pageRow.share_id ?? pageRow.cover_id;

  return {
    language,
    // Home in another language exists once its top and its main trek are published in it.
    isInLanguage: pageRow.locale === language && summary?.locale === language,
    top,
    trek: summary && homeRows?.page ? toHomeTrek({ summary, page: homeRows.page, photos: homeRows.photos, guides: homeRows.guides }, photosPublicBaseUrl, trekFilesPublicBaseUrl, language) : null,
    trekCard: summary ? toTrekCard(summary, photosPublicBaseUrl, homeSlug, language) : null,
    // The admin's "Order on the website": the pinned treks first, then popular, then A–Z.
    otherTreks: trekRows.filter((row) => row.main_slug !== homeSlug).toSorted(byTrekListOrder).map((row) => toTrekCard(row, photosPublicBaseUrl, homeSlug, language)),
    reviews: toHomeReviews(check(reviews, "the reviews"), photosPublicBaseUrl, new Date(), language),
    // Home is the main trek's page: it shows the posts that trek picked, as on the other treks' pages.
    guides: toTrekPageGuides(allGuides, homeRows?.page?.guide_slugs ?? []),
    allGuides,
    latestGuides: toLatestGuides(guideRows, photosPublicBaseUrl, language),
    company: toHomeCompany(aboutRow, photosPublicBaseUrl),
    adventures: toHomeAdventures(adventureSection.data, check(adventures, "the adventures"), photosPublicBaseUrl, language),
    seo: {
      title: pageRow.seo_title.trim() || top.heading,
      description: pageRow.seo_description.trim() || top.intro,
      shareImageBase: shareId ? photoShareUrl(`${photosPublicBaseUrl}/${shareId}`) : undefined,
      isLive: siteRow.is_live,
      // The page is the top and the trek: whichever was saved last.
      dates: toPageDates(pageRow.published_at, latestOf(pageRow.updated_at, summary?.updated_at)),
    },
  };
};
