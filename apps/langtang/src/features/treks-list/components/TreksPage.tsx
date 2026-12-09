import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { JsonLd } from "@/components/shared/JsonLd";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { TrekCard } from "@/features/home/components/TrekCard";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { getTreksPage } from "../services/treksPageRepository";
import { treksFacts } from "../treksFacts";
import { treksJsonLd } from "../treksJsonLd";
import { TREKS_PAGE } from "../treksPageWords";
import { TreksPageTop } from "./TreksPageTop";

/**
 * The Treks page (decided 2026-11-27, "View all" under "Other treks we guide"): its top on night (`TreksPageTop`: the
 * words from Pages › List pages, the treks at a glance and the travel guides' search), then every trek with
 * a page, the main trek first, as the same cards. With none yet, an empty state offers WhatsApp and email (each only
 * when set in Settings).
 */
export const TreksPage = async () => {
  const [{ language, treks, top }, { phoneDisplay, email }] = await Promise.all([getTreksPage(), getSiteSettings()]);
  const words = TREKS_PAGE[language];

  return (
    <main id="main" className="pb-[clamp(56px,8vw,96px)]">
      <JsonLd data={treksJsonLd(treks, language)} />
      <TreksPageTop language={language} top={top} facts={treksFacts(treks, language)} />
      <div className="wrap pt-[clamp(32px,5vw,56px)]">
        {treks.length > 0 ? (
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
            {treks.map((trek) => (
              <TrekCard key={trek.slug} trek={trek} headingLevel="h2" />
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-solid border-line bg-snow p-6">
            <h2 className="text-[22px]!">{words.emptyHeading}</h2>
            <p className="text-muted">{words.emptyText}</p>
            <div className="actions">
              {phoneDisplay && (
                <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={primaryButton}>
                  <WhatsAppLogo />
                  {words.askOnWhatsApp}
                </a>
              )}
              {email && (
                <a href={getEmailUrl({ subject: words.emailSubject })} rel="nofollow" className={outlineButton}>
                  {words.sendEmail}
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
