import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { editorLanguageView } from "@/components/editor/editorLanguageView";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { editorLanguageOf, isExtraLanguage } from "@/features/sites/lib/siteLanguages";
import { listGuideTranslations } from "@/features/sites/services/translationsRepository";
import { removeTrekkingGuide } from "@/features/trekking-guides/actions/removeTrekkingGuide";
import { saveTrekkingGuide } from "@/features/trekking-guides/actions/saveTrekkingGuide";
import { GuidePanel } from "@/features/trekking-guides/components/editor/GuidePanel";
import { GuidesOverview } from "@/features/trekking-guides/components/list/GuidesOverview";
import { EMPTY_GUIDE_VALUES, guidePath } from "@/features/trekking-guides/constants";
import { listTrekkingGuides } from "@/features/trekking-guides/services/guidesRepository";
import { listRegionOptions } from "@/features/treks/services/treksRepository";
import { todayInNepal } from "@/utils/formatDateTime";

export const metadata: Metadata = { title: ADMIN_SECTIONS.trekkingGuides.label };

/**
 * Trekking guides of the website "Working on" shows (each website has its own; design: Admin-people.dc.html). "?guide=<id>" opens a guide's edit panel beside the list,
 * "?guide=new" an empty one; "&added=1" right after adding.
 */
const TrekkingGuidesPage = async ({ searchParams }: PageProps<"/trekking-guides">) => {
  const admin = await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const { guide: openParam, added, lang } = await searchParams;
  // "&lang=de": the open guide's role, bio and quote in one of the website's other languages (2026-11-29).
  const language = editorLanguageOf(site, lang);
  const [guides, regions] = await Promise.all([listTrekkingGuides(site.id, language), listRegionOptions()]);
  const today = todayInNepal();

  const openId = typeof openParam === "string" ? openParam : null;
  const open = guides.find((guide) => guide.id === openId) ?? null;
  const isAdding = openId === "new" && !isExtraLanguage(site, language);
  const translations = open ? await listGuideTranslations([open.id]) : null;
  const languageView =
    open && translations
      ? editorLanguageView({ site, language, rows: translations.get(open.id) ?? [], editorHref: guidePath(open.id), sharedNote: "The name, photo, licence and settings", hasAddress: false })
      : null;

  const panel = (open || isAdding) && (
    <GuidePanel
      // A fresh form for each guide (nothing typed for one guide carries over to another).
      key={`${open?.id ?? "new"}-${language}`}
      action={saveTrekkingGuide.bind(null, site.id, open?.id ?? null, language)}
      languageTabs={languageView?.languageTabs}
      guide={open}
      values={open ?? EMPTY_GUIDE_VALUES}
      regions={regions}
      today={today}
      removeAction={open && admin.role === "super_admin" ? removeTrekkingGuide.bind(null, site.id, open.id) : null}
      isJustAdded={added === "1"}
    />
  );

  return <GuidesOverview guides={guides} regions={regions} openId={open?.id ?? (isAdding ? "new" : null)} today={today} panel={panel || null} />;
};

export default TrekkingGuidesPage;
