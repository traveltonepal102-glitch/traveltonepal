import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { editorLanguageView } from "@/components/editor/editorLanguageView";

import { removeAuthor } from "@/features/authors/actions/removeAuthor";
import { saveAuthor } from "@/features/authors/actions/saveAuthor";
import { AuthorPanel } from "@/features/authors/components/editor/AuthorPanel";
import { AuthorsOverview } from "@/features/authors/components/list/AuthorsOverview";
import { authorPath, EMPTY_AUTHOR_VALUES } from "@/features/authors/constants";
import { toAuthorGuide } from "@/features/authors/lib/authorGuides";
import { listAuthors } from "@/features/authors/services/authorsRepository";
import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { editorLanguageOf, isExtraLanguage } from "@/features/sites/lib/siteLanguages";
import { listAuthorTranslations } from "@/features/sites/services/translationsRepository";
import { listTrekkingGuides } from "@/features/trekking-guides/services/guidesRepository";

export const metadata: Metadata = { title: ADMIN_SECTIONS.authors.label };

/**
 * Authors of the website "Working on" shows (each website has its own, and picks a guide-author from its own trekking
 * guides; design: Admin-authors.dc.html, the "Authors" tab of Admin-people). "?author=<id>" opens an author's
 * edit panel beside the list, "?author=new" an empty one; "&added=1" right after adding.
 */
const AuthorsPage = async ({ searchParams }: PageProps<"/authors">) => {
  const admin = await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const { author: openParam, added, lang } = await searchParams;
  // "&lang=de": the open author's job title and bio in one of the website's other languages (2026-11-29).
  const language = editorLanguageOf(site, lang);
  const [authors, trekkingGuides] = await Promise.all([listAuthors(site.id, language), listTrekkingGuides(site.id)]);
  const guides = trekkingGuides.map(toAuthorGuide);

  const openId = typeof openParam === "string" ? openParam : null;
  const open = authors.find((author) => author.id === openId) ?? null;
  const isAdding = openId === "new" && !isExtraLanguage(site, language);
  const translations = open ? await listAuthorTranslations([open.id]) : null;
  const languageView =
    open && translations
      ? editorLanguageView({ site, language, rows: translations.get(open.id) ?? [], editorHref: authorPath(open.id), sharedNote: "The name, photo and links", hasAddress: false })
      : null;

  const panel = (open || isAdding) && (
    <AuthorPanel
      // A fresh form for each author (nothing typed for one author carries over to another).
      key={`${open?.id ?? "new"}-${language}`}
      action={saveAuthor.bind(null, site.id, open?.id ?? null, language)}
      languageTabs={languageView?.languageTabs}
      author={open}
      // A new author writes in the website's language (its guides are typed in it).
      values={open ?? { ...EMPTY_AUTHOR_VALUES, writesIn: [site.language] }}
      guides={guides}
      takenGuideIds={authors.flatMap((author) => author.guideId ?? [])}
      removeAction={open && admin.role === "super_admin" ? removeAuthor.bind(null, site.id, open.id) : null}
      isJustAdded={added === "1"}
    />
  );

  return <AuthorsOverview authors={authors} guides={guides} openId={open?.id ?? (isAdding ? "new" : null)} panel={panel || null} />;
};

export default AuthorsPage;
