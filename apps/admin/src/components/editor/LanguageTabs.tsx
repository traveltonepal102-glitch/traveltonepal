import { SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cn } from "@ttn/ui/lib/utils";

import { Link } from "@/components/ui/Link";

/** One language's tab: where it opens the editor, and the note under the language's name. */
export type LanguageTab = { language: SiteLanguage; href: string; note: string; isAlert?: boolean };

type LanguageTabsProps = { tabs: readonly LanguageTab[]; current: SiteLanguage };

/**
 * Which language an editor is open in, for a website with several: one tab per language with a note on its state.
 * Plain links, so a tab opens the editor again in that language (unsaved changes are asked about by the editor's leave
 * guard). Nothing for a website with one language.
 */
export const LanguageTabs = ({ tabs, current }: LanguageTabsProps) => {
  if (tabs.length < 2) return null;
  return (
    <nav aria-label="Language" className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isCurrent = tab.language === current;
        return (
          <Link
            key={tab.language}
            href={tab.href}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex flex-col rounded-md border border-solid px-3.5 py-2 no-underline",
              isCurrent ? "border-brand bg-brand-tint text-ink" : "border-border bg-surface text-text hover:border-brand",
            )}
          >
            <span className="font-bold">{SITE_LANGUAGE_LABELS[tab.language]}</span>
            <span className={cn("text-xs", tab.isAlert ? "font-bold text-danger" : "text-muted-foreground")}>{tab.note}</span>
          </Link>
        );
      })}
    </nav>
  );
};
