import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { isExtraLanguage, languagesOf, withEditorLanguage } from "@/features/sites/lib/siteLanguages";
import type { TranslationRow } from "@/features/sites/lib/translationStatus";
import { translationStatuses } from "@/features/sites/lib/translationStatus";
import type { Site } from "@/features/sites/types";

import { EditorLanguageTabs } from "./EditorLanguageTabs";
import type { TranslationPanel } from "./TranslationFields";

type EditorLanguageViewOptions = {
  site: Site;
  language: SiteLanguage;
  /** The item's saved text rows (translationsRepository). */
  rows: readonly TranslationRow[];
  /** The editor's own address, e.g. "/treks/<id>" or "/authors?author=<id>". */
  editorHref: string;
  /** What every language shares, e.g. "Days, prices and photos". */
  sharedNote: string;
  /** False for an item without its own page (an author, a fixed page): no address in the language. */
  hasAddress: boolean;
};

/** "treklangtang.com/de/" for the address hint (the site id until the site has an address). */
const languagePrefix = (site: Site, language: SiteLanguage) => `${(site.url ?? "").replace(/^https?:\/\//, "") || site.id}/${language}/`;

/**
 * For an editor page: the language tabs (nothing for a website with one language) and, in an extra language, what
 * TranslationFields shows. The editor's save action must be bound to the same `language`.
 */
export const editorLanguageView = ({ site, language, rows, editorHref, sharedNote, hasAddress }: EditorLanguageViewOptions) => {
  const statuses = translationStatuses(site, rows);
  const hrefs = Object.fromEntries(languagesOf(site).map((item) => [item, withEditorLanguage(editorHref, site, item)]));
  const current = statuses.find((status) => status.language === language);
  const translation: TranslationPanel | undefined =
    isExtraLanguage(site, language) && current
      ? {
          language,
          slug: current.slug ?? "",
          isPublished: current.state === "published",
          isNew: current.state === "missing",
          addressPrefix: hasAddress ? languagePrefix(site, language) : undefined,
          sharedNote,
        }
      : undefined;
  return { languageTabs: <EditorLanguageTabs statuses={statuses} current={language} hrefs={hrefs} />, translation };
};
