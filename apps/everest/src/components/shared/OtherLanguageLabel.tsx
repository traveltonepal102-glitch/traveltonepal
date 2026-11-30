import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { cn } from "@ttn/ui/lib/utils";

/**
 * "auf Englisch" / "In German" in the page's language, for a linked item that is only in another language: by the page's
 * language, then the item's (none for the same language).
 */
const LABELS: Record<SiteLanguage, Record<SiteLanguage, string>> = {
  de: { de: "", en: "auf Englisch" },
  en: { en: "", de: "In German" },
};

type OtherLanguageLabelProps = {
  /** The language of the item the card links to. */
  itemLanguage: SiteLanguage;
  /** The page's language. */
  pageLanguage: SiteLanguage;
  className?: string;
};

/**
 * Beside a card or link whose item isn't translated into the page's language yet (2026-11-30): the card links to its
 * page in the main language and says so (on an English page, a German item: "In German"). Nothing when the item is in
 * the page's language.
 */
export const OtherLanguageLabel = ({ itemLanguage, pageLanguage, className }: OtherLanguageLabelProps) => {
  if (itemLanguage === pageLanguage) return null;
  return (
    <span lang={pageLanguage} className={cn("rounded-full bg-ocean-tint px-2 py-0.5 text-xs font-semibold text-ocean", className)}>
      {LABELS[pageLanguage][itemLanguage]}
    </span>
  );
};
