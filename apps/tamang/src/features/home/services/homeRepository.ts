import "server-only";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { WebTrekRow } from "@ttn/site-data/database.types";
import { byTrekListOrder } from "@ttn/site-data/listOrder";
import { latestOf, toPageDates } from "@ttn/site-data/pageDates";
import { photoShareUrl } from "@ttn/ui/lib/photos";

import { photosPublicBaseUrl } from "@/env";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { toHomeCompany } from "../homeCompanyRows";
import { toHomeTop, toTrekPageGuides } from "../homeRows";
import { toTrekCard } from "../trekCardRows";
import type { HomeData } from "../types";
import { readAdventures, readGuides, readHomePageRows, readHomeTrek, readHomeTrekOutline, readReviews, readSiteRow, readTrekSummaries } from "./homePartsRepository";

/*
 * What pages read about the whole website, in the page's language, from the parts cached on their own
 * (homePartsRepository): a page asks only for what it shows, so it reads and is rebuilt only for those parts.
 * What isn't translated yet comes in the main language (its cards then link to the main language's pages).
 */

/** The main trek's card first, then the other treks' (the admin's "Order on the website": pinned, popular, A–Z). */
const toTrekCards = (summaries: readonly WebTrekRow[], homeSlug: string | null, language: SiteLanguage) => {
  const summary = summaries.find((row) => row.main_slug === homeSlug);
  return {
    summary,
    trekCard: summary ? toTrekCard(summary, photosPublicBaseUrl, homeSlug, language) : null,
    otherTreks: summaries.filter((row) => row.main_slug !== homeSlug).toSorted(byTrekListOrder).map((row) => toTrekCard(row, photosPublicBaseUrl, homeSlug, language)),
  };
};

/** The treks' cards: the main trek's (null while it has none) and the others'. */
export const getTrekCards = async () => {
  const language = await currentLanguage();
  const [site, summaries] = await Promise.all([readSiteRow(), readTrekSummaries(language)]);
  const { trekCard, otherTreks } = toTrekCards(summaries, site.home_trek_slug, language);
  return { language, trekCard, otherTreks };
};

/** Every published blog, the featured one first, then the newest; and the newest ten, for the menu. */
export const getGuideLists = async () => readGuides(await currentLanguage());

/** What the footer links to on the main trek's page, or null. */
export const getHomeTrekOutline = async () => readHomeTrekOutline(await currentLanguage());

/** The reviews the admin chose to show. */
export const getHomeReviews = async () => readReviews(await currentLanguage());

/** The company section, from About. */
export const getHomeCompany = async () => toHomeCompany((await readHomePageRows(await currentLanguage())).aboutRow, photosPublicBaseUrl);

/** Home's photo, for the page that says an address doesn't exist. */
export const getHomePhoto = async () => {
  const language = await currentLanguage();
  return toHomeTop((await readHomePageRows(language)).pageRow, photosPublicBaseUrl, language).photo;
};

/** Home's custom adventures. */
export const getHomeAdventures = async () => readAdventures(await currentLanguage());

/** Whether a Super admin set the website "Live" in Sites (pages stay out of Google until then). */
export const isSiteLive = async () => (await readSiteRow()).is_live;

/** Everything the home page shows. Throws when the database can't be read (a failed refresh keeps the last good page). */
export const getHomeData = async (): Promise<HomeData> => {
  const language = await currentLanguage();
  const [site, summaries, { pageRow, aboutRow }, homeTrek, reviews, { allGuides, latestGuides }, adventures] = await Promise.all([
    readSiteRow(),
    readTrekSummaries(language),
    readHomePageRows(language),
    readHomeTrek(language),
    readReviews(language),
    readGuides(language),
    readAdventures(language),
  ]);
  const { summary, trekCard, otherTreks } = toTrekCards(summaries, site.home_trek_slug, language);
  const top = toHomeTop(pageRow, photosPublicBaseUrl, language);
  const shareId = pageRow.share_id ?? pageRow.cover_id;

  return {
    language,
    // Home in another language exists once its top and its main trek are published in it.
    isInLanguage: pageRow.locale === language && summary?.locale === language,
    top,
    trek: homeTrek.trek,
    trekCard,
    otherTreks,
    reviews,
    // Home is the main trek's page: it shows the posts that trek picked, as on the other treks' pages.
    guides: toTrekPageGuides(allGuides, homeTrek.guideSlugs),
    allGuides,
    latestGuides,
    company: toHomeCompany(aboutRow, photosPublicBaseUrl),
    adventures,
    seo: {
      title: pageRow.seo_title.trim() || top.heading,
      description: pageRow.seo_description.trim() || top.intro,
      shareImageBase: shareId ? photoShareUrl(`${photosPublicBaseUrl}/${shareId}`) : undefined,
      isLive: site.is_live,
      // The page is the top and the trek: whichever was saved last.
      dates: toPageDates(pageRow.published_at, latestOf(pageRow.updated_at, homeTrek.updatedAt ?? summary?.updated_at)),
    },
  };
};
