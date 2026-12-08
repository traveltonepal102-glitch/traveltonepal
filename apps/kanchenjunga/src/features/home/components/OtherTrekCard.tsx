import { getWhatsAppUrl } from "@ttn/config/contact";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";

const FOOT = "mt-auto flex min-h-11 items-center justify-between gap-3 border-0 border-t border-solid border-line pt-4 font-semibold no-underline";

/**
 * One of the website's other treks (design: Main, "other treks"): its photo with the region, the name, days and highest
 * point, the summary, then the price and the way to its page; the whole card opens it. Without a page yet, it asks on
 * WhatsApp. A trek not translated into the page's language links to its main language's page and says so.
 */
export const OtherTrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].trekCard;
  const textLang = trek.language === language ? undefined : trek.language;
  const price = trek.priceFromUsd !== null ? `${words.from} ${formatUsd(trek.priceFromUsd, language, trek.currency)}` : words.onRequest;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-lg bg-white shadow-[0_1px_0_var(--color-line)] transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-raised motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-16/11 overflow-hidden bg-snow">
        {trek.image && <SiteImage image={trek.image} sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />}
        {trek.region && (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded bg-white px-2.5 py-1.5 text-xs leading-4 font-semibold tracking-[0.14em] text-charcoal uppercase">
            <TrailIcon name="pin" size={14} className="text-rhodo" />
            {trek.region}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6 max-sm:p-5">
        {trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="self-start" />}
        <h3 lang={textLang} className="text-[22px]! leading-7!">
          {trek.hasPage ? (
            // The link's ::after covers the card, so the whole card opens the trek.
            <Link href={trek.href} className="text-charcoal no-underline after:absolute after:inset-0 group-hover:text-rhodo">
              {trek.name}
            </Link>
          ) : (
            trek.name
          )}
        </h3>
        {Boolean(trek.days || trek.maxAltitudeM) && (
          <p className="m-0 flex flex-wrap gap-x-4.5 gap-y-1 text-[15px] leading-5 text-muted">
            {trek.days ? (
              <span className="inline-flex items-center gap-1.5">
                <TrailIcon name="clock" size={17} className="text-rhodo" />
                {formatDays(trek.days, language)}
              </span>
            ) : null}
            {trek.maxAltitudeM ? (
              <span className="inline-flex items-center gap-1.5">
                <TrailIcon name="mountain" size={17} className="text-rhodo" />
                <span className="sr-only">{words.highestPoint}: </span>
                {formatAltitude(trek.maxAltitudeM, language)}
              </span>
            ) : null}
          </p>
        )}
        {trek.summary && (
          <p lang={textLang} className="m-0 flex-auto text-base leading-6.5 text-muted">
            {trek.summary}
          </p>
        )}
        {trek.hasPage ? (
          <p className={`${FOOT} m-0 max-w-none`}>
            <span className="text-charcoal">{price}</span>
            <span aria-hidden="true" className="inline-flex items-center gap-2 text-rhodo">
              {words.view}
              <TrailIcon name="arrow" size={18} />
            </span>
          </p>
        ) : (
          <a href={getWhatsAppUrl(words.whatsAppMessage(trek.name))} target="_blank" rel="nofollow noopener" className={FOOT}>
            <span className="text-charcoal">{price}</span>
            <span className="inline-flex items-center gap-2 text-whatsapp">
              <WhatsAppLogo />
              {words.ask}
            </span>
          </a>
        )}
      </div>
    </article>
  );
};
