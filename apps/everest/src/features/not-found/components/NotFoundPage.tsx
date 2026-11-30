import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { outlineButton, primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { getHomeData } from "@/features/home/services/homeRepository";
import { trekFacts } from "@/features/home/trekFacts";
import type { HomeTrekCard } from "@/features/home/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { routesOf } from "@/lib/routes";

import { NOT_FOUND_WORDS } from "../notFoundWords";

const TrekLink = ({ trek, language }: { trek: HomeTrekCard; language: SiteLanguage }) => (
  <Link href={trek.href} className="flex items-center gap-4 rounded-2xl border border-solid border-line bg-snow p-3 text-text no-underline shadow-card hover:border-ocean">
    <span className="relative block aspect-4/3 w-24 flex-none overflow-hidden rounded-[10px] bg-ocean-tint sm:w-32">
      {trek.image && <SiteImage image={{ ...trek.image, alt: "" }} sizes="128px" className="object-cover" />}
    </span>
    <span className="flex min-w-0 flex-col gap-0.5">
      <span lang={trek.language === language ? undefined : trek.language} className="font-display text-xl leading-6.5 font-semibold text-ink">
        {trek.name}
      </span>
      <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />
      <span className="text-[15px] leading-5.5 text-muted">{trekFacts(trek, language)}</span>
    </span>
    <TrailIcon name="arrow" size={18} className="mr-2 ml-auto flex-none text-ocean max-sm:hidden" />
  </Link>
);

/**
 * A page that doesn't exist, in the page's language: what happened, the way home, the website's treks and how to ask.
 * Details left blank in Site settings are left out.
 */
export const NotFoundPage = async () => {
  const { language, trekCard, otherTreks } = await getHomeData();
  const { phoneDisplay, email } = await getSiteSettings(language);
  const routes = routesOf(language);
  const words = NOT_FOUND_WORDS[language];
  const treks = [...(trekCard ? [trekCard] : []), ...otherTreks].filter((trek) => trek.hasPage);
  const canAsk = Boolean(phoneDisplay || email);

  return (
    <main id="main">
      <div className="border-0 border-b border-solid border-line bg-ice">
        <div className="wrap flex flex-col items-start gap-4 py-14 md:py-20">
          <span className="eyebrow">{words.eyebrow}</span>
          <h1>{words.heading}</h1>
          <p className="max-w-[62ch] text-[19px] leading-7.5">{words.text}</p>
          <div className="actions mt-2 max-sm:w-full">
            <Link href={routes.home} className={primaryButton}>
              {words.home}
            </Link>
            <Link href={routes.contact} className={outlineButton}>
              {words.contact}
            </Link>
          </div>
        </div>
      </div>
      {(treks.length > 0 || canAsk) && (
        <div className={`wrap grid items-start gap-8 py-14 md:py-18 ${treks.length > 0 && canAsk ? "lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : ""}`}>
          {treks.length > 0 && (
            <section aria-labelledby="not-found-treks-h" className="flex flex-col gap-6">
              <SectionHeading id="not-found-treks-h" title={words.treksHeading} />
              <ul className="flex flex-col gap-3">
                {treks.map((trek) => (
                  <li key={trek.slug}>
                    <TrekLink trek={trek} language={language} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {canAsk && (
            <section aria-labelledby="not-found-ask-h" className="flex flex-col gap-3 rounded-2xl bg-ice p-6 md:p-8">
              <h2 id="not-found-ask-h" className="text-[28px]! leading-9!">
                {words.askHeading}
              </h2>
              <p className="text-base leading-6.5">{words.askText}</p>
              <div className="mt-2 flex flex-col gap-2.5">
                {phoneDisplay && (
                  <a href={getWhatsAppUrl(words.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={whatsAppButton}>
                    <WhatsAppLogo />
                    {words.askOnWhatsApp}
                  </a>
                )}
                {email && (
                  <a href={getEmailUrl({ subject: words.emailSubject })} rel="nofollow" className={`${outlineButton} bg-snow!`}>
                    <TrailIcon name="mail" />
                    {words.emailUs}
                  </a>
                )}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
};
