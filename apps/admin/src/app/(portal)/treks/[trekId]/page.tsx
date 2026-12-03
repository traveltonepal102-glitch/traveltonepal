import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";

import { ConfirmRemoveButton } from "@/components/editor/ConfirmRemoveButton";
import { editorLanguageView } from "@/components/editor/editorLanguageView";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { SiteCurrencyProvider } from "@/features/sites/components/SiteCurrency";
import { editorLanguageOf, languageCurrencyOf } from "@/features/sites/lib/siteLanguages";
import { listTrekTranslations } from "@/features/sites/services/translationsRepository";
import { listPhotosByIds } from "@/features/photos/services/photoPickerRepository";
import { listPublishedArticleChoices } from "@/features/travel-guides/services/articleOptions";
import { toGuideOption } from "@/features/trekking-guides/lib/guideOptions";
import { listTrekkingGuides } from "@/features/trekking-guides/services/guidesRepository";
import { deleteTrek } from "@/features/treks/actions/deleteTrek";
import { saveTrek } from "@/features/treks/actions/saveTrek";
import { INTRO_PHOTO_SITE_IDS, TREKS_PATH, trekPath } from "@/features/treks/constants";
import { TrekEditor } from "@/features/treks/components/editor/TrekEditor";
import { toTrekBlockers } from "@/features/treks/lib/trekBlockers";
import { getTrekUsage } from "@/features/treks/services/trekDeletionRepository";
import { getTrek, listRegionOptions, listSimilarTrekOptions, withCurrencyPrices } from "@/features/treks/services/treksRepository";
import { trekFileUrl } from "@/lib/storage/trekFiles";
import { formatDateTime, todayInNepal } from "@/utils/formatDateTime";

type TrekPageProps = PageProps<"/treks/[trekId]">;

/** The trek in the editor's language (main by default), or a 404 for an id that isn't a trek (checked before asking the database). */
const loadTrek = async (params: TrekPageProps["params"], language?: SiteLanguage) => {
  const { trekId } = await params;
  if (!z.uuid().safeParse(trekId).success) notFound();
  const trek = await getTrek(trekId, language);
  if (!trek) notFound();
  return trek;
};

export const generateMetadata = async ({ params }: TrekPageProps): Promise<Metadata> => {
  await requireAdmin();
  return { title: (await loadTrek(params)).name };
};

/**
 * Edit a trek (design: Admin-trek-editor.dc.html). "?added=1" right after it was added, "?copied=1" after "Copy a trek". A trek of another website
 * than "Working on" shows (e.g. after switching) goes back to this website's Treks. A Super admin also gets "Delete",
 * which lists what still uses the trek instead while anything does.
 */
const TrekPage = async ({ params, searchParams }: TrekPageProps) => {
  const admin = await requireAdmin();
  const canDelete = admin.role === "super_admin";
  const { trekId } = await params;
  const { added, copied, lang } = await searchParams;
  const site = await getCurrentSite();
  if (!site) redirect(TREKS_PATH);
  // "?lang=de": the editor in one of the website's other languages (2026-11-29); anything else opens the main one.
  const language = editorLanguageOf(site, lang);
  const [loaded, regions, translations] = await Promise.all([loadTrek(params, language), listRegionOptions(), listTrekTranslations([trekId])]);
  if (loaded.siteId !== site.id) redirect(TREKS_PATH);
  // A language with its own currency (2026-11-30) shows and saves the prices typed in it; the main currency's stay.
  const currency = languageCurrencyOf(site, language);
  const hasOwnCurrency = currency !== site.currency;
  const trek = hasOwnCurrency ? await withCurrencyPrices(loaded, currency) : loaded;
  const { languageTabs, translation } = editorLanguageView({
    site,
    language,
    rows: translations.get(trekId) ?? [],
    editorHref: trekPath(trekId),
    sharedNote: hasOwnCurrency
      ? `Days, the group price list (its prices here are in ${currency}), photos, the route and the settings`
      : "Days, group prices, photos, the route and the settings",
    hasAddress: true,
  });
  const [similarOptions, guides, usage, blogOptions] = await Promise.all([
    listSimilarTrekOptions(trek.siteId, trekId),
    listTrekkingGuides(trek.siteId),
    canDelete ? getTrekUsage(trek.id) : [],
    // Only a region website's trek pages show "Read before you go".
    site.kind === "region" ? listPublishedArticleChoices(trek.siteId) : null,
  ]);
  // A topic's photo can be any library photo, not only the trek's: loaded for its preview.
  const topicPhotos = await listPhotosByIds(trek.knowTopics.flatMap((topic) => (topic.photoId ? [topic.photoId] : [])));
  const today = todayInNepal();

  return (
    <SiteCurrencyProvider value={currency}>
      {/* A fresh form per language: a tab is a link to the same page, and a kept form would still hold the other language's text (and save it here). */}
      <TrekEditor
        key={`${trek.id}-${language}`}
        action={saveTrek.bind(null, trek.siteId, trek.id, language)}
        languageTabs={languageTabs}
        translation={translation}
        values={trek}
        photos={trek.photos}
        trekId={trek.id}
        topicPhotos={topicPhotos}
        regions={regions}
        similarOptions={similarOptions}
        blogOptions={blogOptions}
        hasIntroPhoto={INTRO_PHOTO_SITE_IDS.includes(trek.siteId)}
        guideOptions={guides.map((guide) => toGuideOption(guide, today))}
        regionId={trek.regionId}
        isNew={false}
        trekFileUrls={{ pdfMap: trek.pdfMapPath ? trekFileUrl(trek.pdfMapPath) : null, gpxTrack: trek.gpxTrackPath ? trekFileUrl(trek.gpxTrackPath) : null }}
        lastSaved={`Saved ${formatDateTime(trek.updatedAt)} Nepal time`}
        isJustAdded={added === "1"}
        isJustCopied={copied === "1"}
        headerActions={
          canDelete && (
            <ConfirmRemoveButton
              verb="delete"
              name={trek.name}
              consequence="Its page leaves the website, with its days, prices and questions. Other treks' similar lists drop it, and its reviews stay without a trek. Library photos stay."
              action={deleteTrek.bind(null, trek.siteId, trek.id)}
              blockers={toTrekBlockers(usage)}
            />
          )
        }
      />
    </SiteCurrencyProvider>
  );
};

export default TrekPage;
