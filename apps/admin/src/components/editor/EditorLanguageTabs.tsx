import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cn } from "@ttn/ui/lib/utils";
import Link from "next/link";

import type { TranslationStatus } from "@/features/sites/lib/translationStatus";
import { translationStatusLabel } from "@/features/sites/lib/translationStatus";

type EditorLanguageTabsProps = {
  statuses: readonly TranslationStatus[];
  current: SiteLanguage;
  /** Each language's address of this editor (withEditorLanguage). */
  hrefs: Readonly<Partial<Record<SiteLanguage, string>>>;
};

/**
 * Which language an editor is open in, for a website with several (2026-11-29): one tab per language with the item's
 * state in it. Plain links, so a tab opens the editor again in that language (unsaved changes are asked about by the
 * editor's leave guard). Nothing for a website with one language.
 */
export const EditorLanguageTabs = ({ statuses, current, hrefs }: EditorLanguageTabsProps) => {
  if (statuses.length < 2) return null;
  return (
    <nav aria-label="Language" className="flex flex-wrap gap-2">
      {statuses.map((status) => {
        const isCurrent = status.language === current;
        return (
          <Link
            key={status.language}
            href={hrefs[status.language] ?? "#"}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex flex-col rounded-md border border-solid px-3.5 py-2 no-underline",
              isCurrent ? "border-brand bg-brand-tint text-ink" : "border-border bg-surface text-text hover:border-brand",
            )}
          >
            <span className="font-bold">{SITE_LANGUAGE_LABELS[status.language]}</span>
            <span className={cn("text-xs", status.isOutdated || status.state === "missing" ? "font-bold text-danger" : "text-muted-foreground")}>
              {translationStatusLabel(status)}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
