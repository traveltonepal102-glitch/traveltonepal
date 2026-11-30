import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { TrekCard } from "@/features/home/components/TrekCard";
import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { treksJsonLd } from "../treksJsonLd";
import { TREKS_PAGE } from "../treksPageWords";

/**
 * The Treks page (decided 2026-11-27, "View all" under "Other treks we guide"): every trek with a page, the main trek
 * first, as the same cards. With none yet, an empty state offers WhatsApp and email (each only when set in Settings).
 */
export const TreksPage = async () => {
  const [{ trekCard, otherTreks }, { phoneDisplay, email }, language] = await Promise.all([getHomeData(), getSiteSettings(), currentLanguage()]);
  const words = TREKS_PAGE[language];
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);

  return (
    <main id="main" className="pb-[clamp(56px,8vw,96px)]">
      <JsonLd data={treksJsonLd(treks, language)} />
      <section aria-labelledby="treks-h" className="wrap flex flex-col gap-4.5 pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,48px)]">
        <Breadcrumbs items={[{ label: words.home, href: routesOf(language).home }, { label: words.treks }]} />
        <p className="eyebrow">{words.eyebrow}</p>
        <h1 id="treks-h" className="text-[clamp(38px,4.8vw,60px)]! leading-none!">
          {words.heading}
        </h1>
        <p className="max-w-140 text-lead text-muted">{words.intro}</p>
      </section>
      <div className="wrap">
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
