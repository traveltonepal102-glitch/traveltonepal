import Link from "next/link";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { trekFacts } from "../trekFacts";
import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { CARD_LABEL } from "./tripStyles";

/** "8 days · Moderate · from US$ 340": what the card says under the summary. */
const metaOf = (trek: HomeTrekCard, language: SiteLanguage) =>
  [trekFacts({ ...trek, priceFromUsd: null }, language), trek.priceFromUsd !== null ? CARD_WORDS[language].trekCard.fromPrice(formatPrice(trek.priceFromUsd, language, trek.currency)) : ""].filter(Boolean).join(" · ");

/**
 * "Other treks we guide" (cards in the design's language): the website's other treks with a page (the main trek first
 * on a trek's own page), photo beside name, summary and facts. Hidden while there are none.
 */
type OtherTreksProps = {
  /** The trek's "Similar treks" from its editor, else the website's other treks with a page (`toSimilarTreks`). */
  treks: readonly HomeTrekCard[];
  /** The trek editor's heading and the line under it; blank = the design's words and no line. */
  heading: string;
  intro: string;
};

export const OtherTreks = async ({ treks, heading, intro }: OtherTreksProps) => {
  const shown = treks.filter((trek) => trek.hasPage);
  if (shown.length === 0) return null;
  const language = await currentLanguage();
  const words = CARD_WORDS[language].otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id={SECTION_IDS.similar} className="flex flex-col gap-4">
      <TripHeading id="other-treks-h" eyebrow={words.eyebrow} title={heading || words.title}>
        {intro && <p className="mt-2.5 text-muted">{intro}</p>}
      </TripHeading>
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {shown.map((trek) => (
          <li key={trek.slug} className="card group relative grid grid-cols-[150px_minmax(0,1fr)] overflow-hidden p-0! max-[599px]:grid-cols-1">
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
        ))}
      </ul>
    </section>
  );
};
