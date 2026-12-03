import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { translationStatuses } from "@/features/sites/lib/translationStatus";
import { listArticleTranslations } from "@/features/sites/services/translationsRepository";
import { ArticlesOverview } from "@/features/travel-guides/components/list/ArticlesOverview";
import { listArticles, listAuthorOptions } from "@/features/travel-guides/services/articleOptions";
import { todayInNepal } from "@/utils/formatDateTime";

export const metadata: Metadata = { title: ADMIN_SECTIONS.travelGuides.label };

/** Travel guides list of the website "Working on" shows (the design has only the editor, Admin-article-editor.dc.html; the list follows Treks). */
const TravelGuidesPage = async () => {
  await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const [articles, authors] = await Promise.all([listArticles(site.id), listAuthorOptions(site.id)]);
  // A website with several languages shows each guide's state in the other ones (2026-11-29).
  const translations = site.extraLanguages.length > 0 ? await listArticleTranslations(articles.map((article) => article.id)) : null;
  const items = articles.map((article) => ({ ...article, languages: translations ? translationStatuses(site, translations.get(article.id) ?? []) : undefined }));

  return <ArticlesOverview siteName={site.name} articles={items} authors={authors} today={todayInNepal()} />;
};

export default TravelGuidesPage;
