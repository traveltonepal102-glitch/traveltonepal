import Link from "next/link";

import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { ArrowLink } from "@/components/shared/ArrowLink";
import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { SiteImage } from "@/components/ui/SiteImage";
import { formatPrice } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { trekFacts } from "../trekFacts";
import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/** "8 days · Moderate · from US$ 340" ("8 Tage · Mittel · ab US$ 340"): what the card says under the summary. */
const metaOf = (trek: HomeTrekCard, language: SiteLanguage) =>
  [trekFacts({ ...trek, priceFromUsd: null }, language), trek.priceFromUsd !== null ? CARD_WORDS[language].trekCard.fromPrice(formatPrice(trek.priceFromUsd, language, trek.currency)) : ""].filter(Boolean).join(" · ");

type OtherTreksProps = {
  /** The trek's "Similar treks" from its editor, else the website's other treks with a page (`toSimilarTreks`). */
  treks: readonly HomeTrekCard[];
  /** The trek editor's heading and the line under it; blank = "Other treks in the Langtang region" and no line. */
  heading: string;
  intro: string;
};

/**
 * "Other treks in the Langtang region" (design: Home, more Langtang): photo beside name, summary and facts, and "View
 * all treks". Hidden while there are none.
 */
export const OtherTreks = async ({ treks, heading, intro }: OtherTreksProps) => {
  const shown = treks.filter((trek) => trek.hasPage);
  if (shown.length === 0) return null;
  const language = await currentLanguage();
  const words = CARD_WORDS[language].otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id={SECTION_IDS.similar} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <TripHeading id="other-treks-h" eyebrow={words.eyebrow} title={heading || words.title}>
          {intro && <p className="mt-2 text-[15px] text-muted">{intro}</p>}
        </TripHeading>
        <ArrowLink href={routesOf(language).treks}>{words.viewAll}</ArrowLink>
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {shown.map((trek) => (
          <li key={trek.slug} className="card group relative grid grid-cols-[150px_minmax(0,1fr)] overflow-hidden p-0! max-[599px]:grid-cols-1">
            <div className="relative min-h-37.5 bg-sand max-[599px]:aspect-video">{trek.image && <SiteImage image={trek.image} sizes="(min-width: 600px) 150px, 100vw" className="object-cover" />}</div>
            <div className="flex flex-col gap-1.5 p-4.5">
              <h3 className="text-[19px]! leading-[1.3]! font-bold!">
                {/* The link's ::after covers the card, so the whole card opens the trek. */}
                <Link href={trek.href} className="text-ink no-underline after:absolute after:inset-0 group-hover:text-rust">
                  {trek.name}
                </Link>
                <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="ml-2 align-middle" />
              </h3>
              {trek.summary && <p className="line-clamp-3 text-sm text-muted">{trek.summary}</p>}
              <p className="mt-1 text-[13px] leading-[1.4] font-medium text-glacier-deep">{metaOf(trek, language)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
