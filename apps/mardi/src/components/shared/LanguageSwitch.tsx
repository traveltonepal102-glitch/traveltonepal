import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";

import { LanguageLink } from "./LanguageLink";

/** Each language's name in itself, as a language menu writes it. */
const NAMES: Record<SiteLanguage, string> = { en: "English", de: "Deutsch" };

/** The button's label for screen readers, and a language not ready yet, in the page's language. */
const LABELS: Record<SiteLanguage, string> = { en: "Language", de: "Sprache" };
const COMING_SOON: Record<SiteLanguage, string> = { en: "coming soon", de: "bald verfügbar" };

type LanguageSwitchProps = {
  current: SiteLanguage;
  languages: readonly SiteLanguage[];
  /** The languages with something published (a Home); the others are shown as "coming soon", not as a link. */
  ready: readonly SiteLanguage[];
  /** "dark": on the night strip above the header (light text, a faint border); "light": in the phone menu. */
  tone?: "light" | "dark";
  className?: string;
};

const SUMMARY_TONES = {
  light: "min-h-11 border-line bg-snow px-3.5 text-[15px] text-night hover:border-forest hover:text-forest",
  dark: "min-h-7 border-night-field-line px-2.5 text-fine text-on-night hover:border-on-night hover:text-snow",
} as const;

/** The list opens under the button: to the right edge on the strip, to the left edge in the phone menu. */
const LIST_SIDES = { light: "left-0", dark: "right-0" } as const;

/**
 * The language menu (2026-11-30, as on Trek Langtang and Nar Phu Trek): a globe button with the page's language ("EN"),
 * opening the website's languages, the current one ticked and a language with nothing published yet (no Home in it)
 * greyed out as "coming soon", so choosing a language never does nothing. "/language?to=de&from=/about" (LanguageLink)
 * leads to this page in German, or to the German home page when it has no German version (app/language/route.ts).
 * Built on <details>, so it works without script; nothing for a website with one language. Google finds the versions
 * through hreflang, so the links are nofollow.
 */
export const LanguageSwitch = ({ current, languages, ready, tone = "light", className }: LanguageSwitchProps) => {
  if (languages.length < 2) return null;
  return (
    <details className={`group relative ${className ?? ""}`}>
      <summary
        aria-label={`${LABELS[current]}: ${NAMES[current]}`}
        className={`inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-solid font-bold [&::-webkit-details-marker]:hidden ${SUMMARY_TONES[tone]}`}
      >
        <TrailIcon name="globe" size={tone === "dark" ? 14 : 18} />
        {current.toUpperCase()}
        <TrailIcon name="chevron" size={12} className="transition-transform group-open:rotate-180" />
      </summary>
      <ul className={`absolute ${LIST_SIDES[tone]} z-50 mt-2 flex min-w-56 list-none flex-col rounded-xl border border-solid border-rule bg-snow p-1.5 text-[15px] text-text shadow-raised [--focus-ring:var(--color-focus)]`}>
        {languages.map((language) => (
          <li key={language}>
            {language === current ? (
              <span aria-current="true" className="flex min-h-11 items-center justify-between gap-3 rounded-[10px] px-3 font-bold text-forest">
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
              <LanguageLink language={language} className="flex min-h-11 items-center rounded-[10px] px-3 text-night no-underline hover:bg-tint hover:text-forest">
                {NAMES[language]}
              </LanguageLink>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
};
