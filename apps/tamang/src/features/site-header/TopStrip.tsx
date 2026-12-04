import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { LanguageSwitch } from "@/components/shared/LanguageSwitch";
import type { SiteSettings } from "@/features/site-settings/types";

import { NAV_WORDS } from "./navWords";

/**
 * The charcoal strip above the header (design: the top bar): the local team's line on the left, the WhatsApp number and
 * the email from Site settings on the right (from 800px wide, each left out while blank), and the language menu for a
 * website with several languages.
 */
type TopStripProps = { settings: SiteSettings; language: SiteLanguage; languages: readonly SiteLanguage[]; readyLanguages: readonly SiteLanguage[] };

export const TopStrip = ({ settings, language, languages, readyLanguages }: TopStripProps) => {
  const { email, phoneDisplay } = settings;
  const words = NAV_WORDS[language];
  const reach = [phoneDisplay, email].filter(Boolean).join(" · ");

  return (
    <div className="bg-night text-[13px] leading-[1.65] text-on-night-muted print:hidden">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 py-2.25">
        <span>{words.team}</span>
        <span className="flex items-center gap-4">
          {reach && <span className="max-[799px]:hidden">{reach}</span>}
          <LanguageSwitch current={language} languages={languages} ready={readyLanguages} tone="dark" />
        </span>
      </div>
    </div>
  );
};
