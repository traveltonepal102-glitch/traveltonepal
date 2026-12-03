import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";

import { LanguageLink } from "./LanguageLink";

/** Each language's name in itself, as a language menu writes it. */
const NAMES: Record<SiteLanguage, string> = { de: "Deutsch", en: "English" };

/** The button's label for screen readers, and a language not ready yet, in the page's language. */
const LABELS: Record<SiteLanguage, string> = { de: "Sprache", en: "Language" };
const COMING_SOON: Record<SiteLanguage, string> = { de: "bald verfügbar", en: "coming soon" };

type LanguageSwitchProps = {
  current: SiteLanguage;
  languages: readonly SiteLanguage[];
  /** The languages with something published (a Home); the others are shown as "coming soon", not as a link. */
  ready: readonly SiteLanguage[];
  className?: string;
};

/**
 * The language menu (2026-11-30, as on Annapurna Trekking and Nar Phu Trek): a globe button with the page's language
 * ("DE"), a pill as tall as the header's "E-Mail" button, opening the website's languages, the current one ticked and a
 * language with nothing published yet (no Home in it) greyed out as "coming soon", so choosing a language never does
 * nothing. "/language?to=en&from=/ueber-uns" (LanguageLink) leads to this page in English, or to the English home page
 * when it has no English version (app/language/route.ts). Built on <details>, so it works without script; nothing for a
 * website with one language. Google finds the versions through hreflang, so the links are nofollow.
 */
export const LanguageSwitch = ({ current, languages, ready, className }: LanguageSwitchProps) => {
  if (languages.length < 2) return null;
  return (
    <details className={`group relative ${className ?? ""}`}>
      <summary
        aria-label={`${LABELS[current]}: ${NAMES[current]}`}
        className="inline-flex min-h-11.5 cursor-pointer list-none items-center gap-1.5 rounded-full border-[1.5px] border-solid border-line bg-snow px-4 text-[15px] font-semibold text-ocean hover:border-ocean [&::-webkit-details-marker]:hidden"
      >
        <TrailIcon name="globe" size={18} />
        {current.toUpperCase()}
        <TrailIcon name="chevron" size={12} className="transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 z-50 mt-2 flex min-w-56 list-none flex-col rounded-2xl border border-solid border-line bg-snow p-1.5 text-[15px] shadow-raised">
        {languages.map((language) => (
          <li key={language}>
            {language === current ? (
              <span aria-current="true" className="flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3 font-semibold text-ocean">
                {NAMES[language]}
                <TrailIcon name="check" size={16} />
              </span>
            ) : !ready.includes(language) ? (
              <span aria-disabled="true" className="flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3 text-muted">
                {NAMES[language]}
                <span lang={current} className="text-xs whitespace-nowrap">
                  {COMING_SOON[current]}
                </span>
              </span>
            ) : (
              <LanguageLink language={language} className="flex min-h-11 items-center rounded-[10px] px-3 text-ink no-underline hover:bg-ocean-tint hover:text-ocean">
                {NAMES[language]}
              </LanguageLink>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
};
