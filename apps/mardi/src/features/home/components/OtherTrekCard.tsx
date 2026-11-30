import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeTrekCard } from "../types";
import { PAGE_WORDS } from "../words/pageWords";

/**
 * One of the website's other treks (design: Similar treks): its photo with the editor's card badge, its days, level and
 * highest point, name and summary, then the "From" price under a hairline. The name's link covers the card; without a
 * page yet, it asks on WhatsApp. A trek not translated into the page's language links to its main language's page and
 * says so.
 */
export const OtherTrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const words = PAGE_WORDS[language].trekCard;
  const textLang = trek.language === language ? undefined : trek.language;
  const facts = [trek.days ? formatDays(trek.days, language) : "", trek.difficulty, trek.maxAltitudeM ? formatAltitude(trek.maxAltitudeM, language) : ""].filter(Boolean);

  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-16/10 bg-rule">
        {trek.image && <SiteImage image={trek.image} sizes="(min-width: 1001px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />}
        {trek.badge && <span className="absolute top-2.5 left-2.5 rounded-full bg-sun px-2.5 py-0.75 text-xs leading-4 font-bold text-night">{trek.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-4 pt-3.5 pb-4 [--text-measure:none]">
        {facts.length > 0 && (
          <p className="m-0 flex flex-wrap gap-x-4 gap-y-1.5 text-fine text-muted">
            {facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </p>
        )}
        {trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />}
        <h3 lang={textLang} className="m-0 text-lg leading-[1.3] font-bold">
          {trek.hasPage ? (
            // The link's ::after covers the card, so the whole card opens the trek.
            <Link href={trek.href} className="text-night no-underline after:absolute after:inset-0 group-hover:text-night group-hover:underline group-hover:underline-offset-3">
              {trek.name}
            </Link>
          ) : (
            trek.name
          )}
        </h3>
        {trek.summary && (
          <p lang={textLang} className="m-0 text-small text-muted">
            {trek.summary}
          </p>
        )}
        <div className="mt-auto flex items-baseline justify-between gap-3 border-0 border-t border-solid border-rule-soft pt-2.5">
          {trek.priceFromUsd !== null ? (
            <>
              <span className="text-fine text-muted">{words.from}</span>
              <strong className="text-xl leading-none font-bold text-night">{formatUsd(trek.priceFromUsd, language, trek.currency)}</strong>
            </>
          ) : (
            <span className="text-fine text-muted">{words.onRequest}</span>
          )}
        </div>
        {!trek.hasPage && (
          <a href={getWhatsAppUrl(words.whatsAppMessage(trek.name))} target="_blank" rel="nofollow noopener" className="inline-flex min-h-11 items-center gap-2 self-start font-bold text-small">
            <WhatsAppLogo />
            {words.ask}
          </a>
        )}
      </div>
    </article>
  );
};
