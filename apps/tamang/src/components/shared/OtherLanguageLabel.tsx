import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cn } from "@ttn/ui/lib/utils";

import { defineWords } from "@/lib/i18n/words";

/** "auf Englisch" in the page's language, for a linked item that is only in another language. */
const LABELS = defineWords<Record<SiteLanguage, string>>({
  en: { en: "", de: "in German" },
  de: { en: "auf Englisch", de: "" },
});

type OtherLanguageLabelProps = {
  /** The language of the item the card links to. */
  itemLanguage: SiteLanguage;
  /** The page's language. */
  pageLanguage: SiteLanguage;
  className?: string;
};

/**
 * Beside a card or link whose item isn't translated into the page's language yet (2026-11-29): the card links to its
 * page in the main language and says so ("auf Englisch"). Nothing when the item is in the page's language.
 */
export const OtherLanguageLabel = ({ itemLanguage, pageLanguage, className }: OtherLanguageLabelProps) => {
  if (itemLanguage === pageLanguage) return null;
  return (
    <span lang={pageLanguage} className={cn("rounded-full bg-mist px-2 py-0.5 text-xs font-semibold text-ink", className)}>
      {LABELS[pageLanguage][itemLanguage]}
    </span>
  );
};
