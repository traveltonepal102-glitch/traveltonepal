import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { LanguageSwitch } from "@/components/shared/LanguageSwitch";
import type { SiteSettings } from "@/features/site-settings/types";

import { NAV_WORDS } from "./navWords";

/** "Kathmandu, Nepal" from the office address: its last two parts. */
const cityOf = (address: string) => address.split(",").map((part) => part.trim()).filter(Boolean).slice(-2).join(", ");

/**
 * The night strip above the header (design: the top bar): the licence line on the left, the email and the number with
 * its apps on the right (wide screens only), and the language menu (on every width, for a website with several
 * languages). Each part is left out while Site settings leaves it blank.
 */
type TopStripProps = { settings: SiteSettings; language: SiteLanguage; languages: readonly SiteLanguage[]; readyLanguages: readonly SiteLanguage[] };

export const TopStrip = ({ settings, language, languages, readyLanguages }: TopStripProps) => {
  const { licence, officeAddress, email, phoneDisplay } = settings;
  const words = NAV_WORDS[language];
  const city = cityOf(officeAddress);
  const lead = [licence ? words.licensed : "", city].filter(Boolean).join(" · ");
  const reach = [email, phoneDisplay && words.phoneApps(phoneDisplay)].filter(Boolean).join(" · ");
  const hasLanguages = languages.length > 1;
  if (!lead && !reach && !hasLanguages) return null;

  return (
    <div className="bg-night text-[13px] leading-[1.4] font-medium text-on-night-muted print:hidden">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-1.5">
        {lead && <span className="py-1">{lead}</span>}
        <span className="ml-auto flex items-center gap-4">
          {reach && <span className="max-[799px]:hidden">{reach}</span>}
          <LanguageSwitch current={language} languages={languages} ready={readyLanguages} tone="dark" />
        </span>
      </div>
    </div>
  );
};
