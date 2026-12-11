import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { translationStatuses } from "@/features/sites/lib/translationStatus";
import { listArticleTranslations } from "@/features/sites/services/translationsRepository";
import { saveGuideListOrder } from "@/features/travel-guides/actions/saveGuideListOrder";
import { ArticlesOverview } from "@/features/travel-guides/components/list/ArticlesOverview";
import { GUIDE_USUAL_ORDER, toGuideOrderItems } from "@/features/travel-guides/lib/guideListOrder";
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

  const orderItems = toGuideOrderItems(articles);
  const order = orderItems.length > 0 && {
    kicker: "Travel guides",
    noun: "travel guide",
    usualOrder: GUIDE_USUAL_ORDER,
    note: "The featured guide keeps its large place where a page has one.",
    items: orderItems,
    action: saveGuideListOrder.bind(null, site.id),
  };

  return <ArticlesOverview siteName={site.name} articles={items} authors={authors} today={todayInNepal()} order={order || null} />;
};

export default TravelGuidesPage;
