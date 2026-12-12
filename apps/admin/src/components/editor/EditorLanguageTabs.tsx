import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { TranslationStatus } from "@/features/sites/lib/translationStatus";
import { translationStatusLabel } from "@/features/sites/lib/translationStatus";

import { LanguageTabs } from "./LanguageTabs";

type EditorLanguageTabsProps = {
  statuses: readonly TranslationStatus[];
  current: SiteLanguage;
  /** Each language's address of this editor (withEditorLanguage). */
  hrefs: Readonly<Partial<Record<SiteLanguage, string>>>;
};

/**
 * Which language an editor is open in, for a website with several (2026-11-29): one tab per language with the item's
 * translation state in it. Nothing for a website with one language.
 */
export const EditorLanguageTabs = ({ statuses, current, hrefs }: EditorLanguageTabsProps) => (
  <LanguageTabs
    current={current}
    tabs={statuses.map((status) => ({
      language: status.language,
      href: hrefs[status.language] ?? "#",
      note: translationStatusLabel(status),
      isAlert: status.isOutdated || status.state === "missing",
    }))}
  />
);
