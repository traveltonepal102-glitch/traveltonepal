import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { editorLanguageView } from "@/components/editor/editorLanguageView";
import { env } from "@/env";
import { authorPath } from "@/features/authors/constants";
import { listAuthors } from "@/features/authors/services/authorsRepository";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { saveAboutPage } from "@/features/pages/actions/saveAboutPage";
import { saveContactPage } from "@/features/pages/actions/saveContactPage";
import { saveLegalPages } from "@/features/pages/actions/saveLegalPages";
import { saveListPages } from "@/features/pages/actions/saveListPages";
import { AboutPageEditor } from "@/features/pages/components/about/AboutPageEditor";
import { ContactPageEditor } from "@/features/pages/components/contact/ContactPageEditor";
import { LegalPagesEditor } from "@/features/pages/components/legal/LegalPagesEditor";
import { ListPagesEditor } from "@/features/pages/components/ListPagesEditor";
import { EDITABLE_PAGES, LEGAL_PAGES, LEGAL_PAGES_ROUTE, LIST_PAGES_ROUTE, isEditablePage, listPagesFor } from "@/features/pages/constants";
import type { LegalPageSlug, ListPageSlug } from "@/features/pages/constants";
import { aboutFactsFrom } from "@/features/pages/lib/aboutFacts";
import { aboutTeamPeople } from "@/features/pages/lib/aboutTeamPeople";
import { toAboutValues } from "@/features/pages/lib/aboutContent";
import { toContactValues, toLegalValues } from "@/features/pages/lib/pageContent";
import { getSitePage, getSitePages } from "@/features/pages/services/pagesRepository";
import { listRegions } from "@/features/regions/services/regionsRepository";
import { getSiteSettings } from "@/features/settings/services/settingsRepository";
import { guidePath } from "@/features/trekking-guides/constants";
import { listTrekkingGuides } from "@/features/trekking-guides/services/guidesRepository";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { editorLanguageOf, isExtraLanguage } from "@/features/sites/lib/siteLanguages";
import { mergeTranslationRows } from "@/features/sites/lib/translationStatus";
import { listPageTranslations } from "@/features/sites/services/translationsRepository";
import type { SitePageSlug } from "@/lib/supabase/database.types";
import type { Site } from "@/features/sites/types";
import { formatDateTime } from "@/utils/formatDateTime";
import { pageWebsitePath } from "@/features/pages/lib/pageWebsitePath";

export const generateMetadata = async ({ params }: PageProps<"/pages/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  if (slug === LIST_PAGES_ROUTE) return { title: "List pages" };
  if (slug === LEGAL_PAGES_ROUTE) return { title: "Legal pages" };
  return { title: EDITABLE_PAGES.find((page) => page.slug === slug)?.label ?? "Pages" };
};

const savedLabel = (updatedAt: string) => `Published · saved ${formatDateTime(updatedAt)} Nepal time`;

/** "View on site" opens the main website; a region website isn't built yet, so its pages have none. */
const viewOnSiteUrl = (site: Site) => (site.kind === "main" ? (env.WEBSITE_URL ?? null) : null);

/**
 * The language tabs of a page editor and, in an extra language, its "Published" switch (2026-11-29). An editor of
 * several pages shows them as one: a language is published when every page is.
 */
const pageLanguageView = async (site: Site, language: SiteLanguage, slugs: readonly SitePageSlug[], editorHref: string) => {
  const rows = await listPageTranslations(site.id, site.language, slugs);
  const merged = mergeTranslationRows(slugs.map((slug) => rows.get(slug) ?? []), site.language);
  return editorLanguageView({ site, language, rows: merged, editorHref, sharedNote: "The photos, the founder and the page's place on the website", hasAddress: false });
};

/** An extra language to load the pages' text in; undefined for the main language (site_pages itself). */
const extraOf = (site: Site, language: SiteLanguage) => (isExtraLanguage(site, language) ? language : undefined);

/** The list editor, open at ?page=<slug> (its first page when missing or unknown). */
const ListPagesEditorPage = async (site: Site, pageParam: unknown, language: SiteLanguage) => {
  const listPages = listPagesFor(site.kind);
  const slugs = listPages.map((page) => page.slug);
  const [pages, languageView] = await Promise.all([getSitePages(site.id, slugs, extraOf(site, language)), pageLanguageView(site, language, slugs, `/pages/${LIST_PAGES_ROUTE}`)]);
  const latest = pages.map((page) => page.updatedAt).sort().at(-1);
  const pageOf = (slug: ListPageSlug) => pages.find((page) => page.slug === slug);
  // Every list page of the site has its row (made with the site); a missing one is a broken site.
  if (!latest || listPages.some((page) => !pageOf(page.slug))) notFound();
  const initialPage = listPages.find((page) => page.slug === pageParam)?.slug ?? listPages[0].slug;
  return (
    <ListPagesEditor
      key={language}
      action={saveListPages.bind(null, site.id, language)}
      {...languageView}
      pages={listPages}
      siteName={site.name}
      values={Object.fromEntries(listPages.map((page) => [page.slug, pageOf(page.slug)?.top]))}
      topPhotos={Object.fromEntries(listPages.map((page) => [page.slug, pageOf(page.slug)?.photo ?? null]))}
      sharePhotos={Object.fromEntries(listPages.map((page) => [page.slug, pageOf(page.slug)?.sharePhoto ?? null]))}
      initialPage={initialPage}
      websiteUrl={viewOnSiteUrl(site)}
      lastSaved={savedLabel(latest)}
    />
  );
};

/** The legal editor, open at ?page=<slug> (Terms when missing or unknown). */
const LegalPagesEditorPage = async (site: Site, pageParam: unknown, language: SiteLanguage) => {
  const slugs = LEGAL_PAGES.map((page) => page.slug);
  const [pages, languageView] = await Promise.all([getSitePages(site.id, slugs, extraOf(site, language)), pageLanguageView(site, language, slugs, `/pages/${LEGAL_PAGES_ROUTE}`)]);
  const latest = pages.map((page) => page.updatedAt).sort().at(-1);
  const valuesOf = (slug: LegalPageSlug) => {
    const page = pages.find((item) => item.slug === slug);
    return page ? toLegalValues(page) : undefined;
  };
  const [terms, privacy, impressum, cookies] = [valuesOf("terms"), valuesOf("privacy"), valuesOf("impressum"), valuesOf("cookies")];
  if (!terms || !privacy || !impressum || !cookies || !latest) notFound();
  const initialPage = LEGAL_PAGES.find((page) => page.slug === pageParam)?.slug ?? "terms";
  return (
    <LegalPagesEditor
      key={language}
      action={saveLegalPages.bind(null, site.id, language)}
      {...languageView}
      values={{ terms, privacy, impressum, cookies }}
      initialPage={initialPage}
      websiteUrl={viewOnSiteUrl(site)}
      site={site}
      lastSaved={savedLabel(latest)}
    />
  );
};

/** One page's editor: /pages/about, /pages/contact, /pages/lists (the list pages) or /pages/legal (the legal pages). */
const SitePageEditorPage = async ({ params, searchParams }: PageProps<"/pages/[slug]">) => {
  await requireAdmin();
  const [{ slug }, site, query] = await Promise.all([params, getCurrentSite(), searchParams]);
  if (!isEditablePage(slug) || !site) notFound();
  // "?lang=de": the page's text in one of the website's other languages (2026-11-29); anything else opens the main one.
  const language = editorLanguageOf(site, query.lang);
  if (slug === LIST_PAGES_ROUTE) return ListPagesEditorPage(site, query.page, language);
  if (slug === LEGAL_PAGES_ROUTE) return LegalPagesEditorPage(site, query.page, language);

  const [page, languageView] = await Promise.all([getSitePage(site.id, slug, extraOf(site, language)), pageLanguageView(site, language, [slug], `/pages/${slug}`)]);
  if (!page) notFound();
  const lastSaved = savedLabel(page.updatedAt);
  const websiteUrl = viewOnSiteUrl(site);

  if (slug === "contact") {
    return <ContactPageEditor key={language} action={saveContactPage.bind(null, site.id, language)} {...languageView} values={toContactValues(page)} photo={page.photo} sharePhoto={page.sharePhoto} websiteUrl={websiteUrl} websitePath={pageWebsitePath("contact", "/contact", site)} lastSaved={lastSaved} />;
  }

  // The website's own people: its founder is one of its office authors, its team its own authors and guides.
  const [authors, guides, settings, regions] = await Promise.all([listAuthors(site.id), listTrekkingGuides(site.id), getSiteSettings(site.id), site.kind === "main" ? listRegions() : null]);
  return (
    <AboutPageEditor
      key={language}
      action={saveAboutPage.bind(null, site.id, language)}
      {...languageView}
      values={toAboutValues(page)}
      photo={page.photo}
      sharePhoto={page.sharePhoto}
      photoSlots={page.photoSlots}
      officeAuthors={authors.filter((author) => author.kind === "office").map((author) => ({ id: author.id, name: author.name, jobTitle: author.jobTitle }))}
      team={aboutTeamPeople(authors, guides, { authorHref: authorPath, guideHref: guidePath })}
      facts={aboutFactsFrom(settings, regions?.length ?? null)}
      websiteUrl={websiteUrl}
      websitePath={pageWebsitePath("about", "/about", site)}
      lastSaved={lastSaved}
    />
  );
};

export default SitePageEditorPage;
