import { getWhatsAppUrl } from "@ttn/config/contact";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import type { SitePageTop } from "@/features/site-pages/types";
import { routesOf } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";

export type AboutStat = { value: string; label: string };

type AboutHeroProps = {
  top: SitePageTop;
  stats: readonly AboutStat[];
  language: SiteLanguage;
  /** "Meet our founder" only when the story is there to meet; WhatsApp only with a number in Site settings. */
  hasStory: boolean;
  hasWhatsApp: boolean;
};

/** The top on snow (design: About): breadcrumb, label, H1, intro and the two ways on, the page's photo beside them, and the company's numbers under both. */
export const AboutHero = ({ top, stats, language, hasStory, hasWhatsApp }: AboutHeroProps) => {
  const words = ABOUT_WORDS[language];
  return (
    <div className="overflow-hidden bg-snow">
      <div className="wrap pt-8 md:pt-10">
        <Breadcrumbs items={[{ label: words.breadcrumb.home, href: routesOf(language).home }, { label: words.breadcrumb.page }]} />
        <div className="mt-8 flex flex-col gap-10 md:mt-10 lg:flex-row lg:items-stretch lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col lg:pb-14">
            <p className="eyebrow eyebrow-peak">{top.eyebrow || words.hero.eyebrow(SITE_NAME)}</p>
            <h1 className="mt-4.5">{top.heading}</h1>
            {top.intro && <p className="mt-5.5 text-[19px] leading-8 text-text">{top.intro}</p>}
            {(hasStory || hasWhatsApp) && (
              <div className="actions mt-7.5">
                {hasStory && (
                  <a href={`#${ABOUT_SECTIONS.story}`} className={primaryButton}>
                    {words.hero.meetFounder}
                  </a>
                )}
                {hasWhatsApp && (
                  <a href={getWhatsAppUrl(words.hero.whatsAppMessage)} target="_blank" rel="nofollow noopener" className={`${whatsAppButton} rounded-full!`}>
                    <WhatsAppLogo />
                    {words.hero.talkToTeam}
                  </a>
                )}
              </div>
            )}
          </div>
          {top.cover && (
            <div className="relative aspect-4/3 min-w-0 overflow-hidden rounded-brand bg-rhodo-tint lg:aspect-auto lg:min-h-120 lg:flex-[0_1_520px] lg:rounded-b-none">
              <SiteImage image={top.cover} isPriority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      </div>
      {stats.length > 0 && (
        <div className="wrap mt-10 lg:mt-0">
          <dl aria-label={words.stats.label} className="grid grid-cols-2 rounded-t-brand border border-b-0 border-solid border-line bg-white lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse border-0 border-b border-solid border-line px-5.5 py-5 odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0">
                <dt className="mt-1 text-sm leading-5 text-muted">{stat.label}</dt>
                <dd className="text-2xl leading-9 font-bold break-words text-rhodo sm:text-[30px]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
};
