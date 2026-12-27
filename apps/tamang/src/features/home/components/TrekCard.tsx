import type { SiteLanguage } from "@ttn/config/siteLanguage";
import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { trekFacts } from "../trekFacts";
import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { CARD_LABEL } from "./tripStyles";

/** "8 days · Moderate · from US$ 340": what the card says under the summary. */
const metaOf = (trek: HomeTrekCard, language: SiteLanguage) =>
  [trekFacts({ ...trek, priceFromUsd: null }, language), trek.priceFromUsd !== null ? CARD_WORDS[language].trekCard.fromPrice(formatPrice(trek.priceFromUsd, language, trek.currency)) : ""].filter(Boolean).join(" · ");

/** A trek in a list ("Other treks we guide", the Treks page): photo beside name, summary and facts; the whole card opens it. */
export const TrekCard = async ({ trek }: { trek: HomeTrekCard }) => {
  const language = await currentLanguage();
  return (
    <li className="card group relative grid grid-cols-[150px_minmax(0,1fr)] overflow-hidden p-0! max-[599px]:grid-cols-1">
      <div className="relative min-h-40 bg-sand max-[599px]:aspect-video">{trek.image && <SiteImage image={trek.image} sizes="(min-width: 600px) 150px, 100vw" className="object-cover" />}</div>
      <div className="flex flex-col gap-2 px-5 pt-4.5 pb-5">
        <h3 className="text-xl! leading-[1.3]!">
          {/* The link's ::after covers the card, so the whole card opens the trek. */}
          <Link href={trek.href} className="text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
            {trek.name}
          </Link>
          <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="ml-2 align-middle" />
        </h3>
        {trek.summary && <p className="line-clamp-3 text-[15px] text-muted">{trek.summary}</p>}
        <p className={`mt-1 ${CARD_LABEL}`}>{metaOf(trek, language)}</p>
      </div>
    </li>
  );
};
