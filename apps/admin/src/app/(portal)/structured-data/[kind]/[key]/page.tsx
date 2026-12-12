import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { LanguageTabs } from "@/components/editor/LanguageTabs";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { editorLanguageOf, withEditorLanguage } from "@/features/sites/lib/siteLanguages";
import { websiteUrlOf } from "@/features/sites/lib/websiteUrl";
import { savePageSchemas } from "@/features/structured-data/actions/savePageSchemas";
import { PageSchemasEditor } from "@/features/structured-data/components/PageSchemasEditor";
import { STRUCTURED_DATA_PATH, automaticSchemas, pageSchemasPath } from "@/features/structured-data/constants";
import { pageLanguages } from "@/features/structured-data/lib/pageLanguages";
import { toPageRef } from "@/features/structured-data/lib/pageRef";
import { schemaLanguageTabs } from "@/features/structured-data/lib/schemaLanguageTabs";
import { getPageSchemas, getPageTranslationRows, listSchemaPages } from "@/features/structured-data/services/structuredDataRepository";
import { formatDateTime } from "@/utils/formatDateTime";

export const metadata: Metadata = { title: ADMIN_SECTIONS.structuredData.label };

/**
 * One page's structured data on the website "Working on" shows: /structured-data/<page | trek | region | guide>/<slug or
 * id>, in one language with "?lang=de" (each language has its own blocks, 2026-12-12; the main language needs none). A
 * page the website doesn't have (e.g. after switching websites) goes back to the list.
 */
const PageSchemasPage = async ({ params, searchParams }: PageProps<"/structured-data/[kind]/[key]">) => {
  const admin = await requireAdmin();
  const [{ kind, key }, query, site] = await Promise.all([params, searchParams, getCurrentSite()]);
  const ref = toPageRef(kind, key);
  if (!ref || !site) notFound();
  const language = editorLanguageOf(site, query.lang);
  const isMain = language === site.language;

  const [pages, saved, translationRows] = await Promise.all([listSchemaPages(site), getPageSchemas(ref, site.id, language), getPageTranslationRows(ref, site)]);
  const page = pages.find((candidate) => candidate.kind === ref.kind && candidate.key === ref.key);
  if (!page) redirect(STRUCTURED_DATA_PATH);

  // An extra language without blocks yet may start from the main language's ("Copy from English").
  const mainBlocks = !isMain && saved.blocks.length === 0 ? (await getPageSchemas(ref, site.id, site.language)).blocks : [];
  const languages = pageLanguages(page, site, translationRows);
  const current = languages.find((item) => item.language === language);
  const websiteUrl = websiteUrlOf(site);
  const languageName = SITE_LANGUAGE_LABELS[language];

  return (
    <PageSchemasEditor
      key={language}
      action={savePageSchemas.bind(null, site.id, ref.kind, ref.key, language)}
      page={page}
      blocks={saved.blocks}
      automaticSchemas={automaticSchemas(ref, site.kind, site.id)}
      pageUrl={websiteUrl && current ? `${websiteUrl}${current.websitePath}` : null}
      canEdit={admin.role === "super_admin"}
      lastSaved={saved.updatedAt ? `Saved ${formatDateTime(saved.updatedAt)} Nepal time` : "No schemas saved yet"}
      languageTabs={<LanguageTabs current={language} tabs={schemaLanguageTabs(page, languages, (item) => withEditorLanguage(pageSchemasPath(ref), site, item))} />}
      language={
        isMain
          ? undefined
          : {
              name: languageName,
              websitePath: current?.websitePath ?? null,
              isPublished: current?.isPublished ?? false,
              copyFrom: mainBlocks.length > 0 ? { name: SITE_LANGUAGE_LABELS[site.language], blocks: mainBlocks } : undefined,
            }
      }
    />
  );
};

export default PageSchemasPage;
