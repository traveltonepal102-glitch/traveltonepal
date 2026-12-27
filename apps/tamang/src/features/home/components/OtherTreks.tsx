import Link from "next/link";

import { outlineButton } from "@/components/ui/buttonStyles";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { SECTION_IDS } from "./sectionIds";
import { TrekCard } from "./TrekCard";
import { TripHeading } from "./TripHeading";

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
          <TrekCard key={trek.slug} trek={trek} />
        ))}
      </ul>
      <Link href={routesOf(language).treks} className={`${outlineButton} self-center`}>
        {NAV_WORDS[language].allTreks}
      </Link>
    </section>
  );
};
