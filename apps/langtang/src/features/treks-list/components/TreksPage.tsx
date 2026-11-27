import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { TrekCard } from "@/features/home/components/TrekCard";
import { getHomeData } from "@/features/home/services/homeRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";

import { TREKS_PAGE, treksJsonLd } from "../seo";

/**
 * The Treks page (decided 2026-11-27, "View all" under "Other treks we guide"): every trek with a page, the main trek
 * first, as the same cards. With none yet, an empty state offers WhatsApp and email (each only when set in Settings).
 */
export const TreksPage = async () => {
  const [{ trekCard, otherTreks }, { phoneDisplay, email }] = await Promise.all([getHomeData(), getSiteSettings()]);
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);

  return (
    <main id="main" className="pb-[clamp(56px,8vw,96px)]">
      <JsonLd data={treksJsonLd(treks)} />
      <section aria-labelledby="treks-h" className="wrap flex flex-col gap-4.5 pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,48px)]">
        <Breadcrumbs items={[{ label: "Home", href: ROUTES.home }, { label: "Treks" }]} />
        <p className="eyebrow">{TREKS_PAGE.eyebrow}</p>
        <h1 id="treks-h" className="text-[clamp(38px,4.8vw,60px)]! leading-none!">
          {TREKS_PAGE.heading}
        </h1>
        <p className="max-w-140 text-lead text-muted">{TREKS_PAGE.intro}</p>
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
            <h2 className="text-[22px]!">Our treks are on the way</h2>
            <p className="text-muted">Tell us when you would like to go and we will plan your Langtang trek with you.</p>
            <div className="actions">
              {phoneDisplay && (
                <a href={getWhatsAppUrl("Hello! I'd like to plan a Langtang trek.")} target="_blank" rel="nofollow noopener" className={primaryButton}>
                  <WhatsAppLogo />
                  Ask on WhatsApp
                </a>
              )}
              {email && (
                <a href={getEmailUrl({ subject: "Planning a Langtang trek" })} rel="nofollow" className={outlineButton}>
                  Send us an email
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
