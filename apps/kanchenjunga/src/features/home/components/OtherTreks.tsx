import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { outlineButton } from "@/components/ui/buttonStyles";
import { NAV_WORDS } from "@/features/site-header/navWords";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = {
  current: HomeTrekCard | null;
  /** The trek's "Similar treks" from its editor, else the website's other treks (`toSimilarTreks`). */
  treks: readonly HomeTrekCard[];
  eyebrow?: string;
  /** Blank: the page's own words (the trek editor's heading when typed). */
  title?: string;
  /** The trek editor's line under the heading; none when blank. */
  intro?: string;
};

/**
 * The website's other treks (design: Main, "other treks"): a card each, three across on a laptop, on the snow band. The
 * eyebrow and title default to the page's language's words. Hidden while there are none.
 */
export const OtherTreks = async ({ treks, eyebrow, title, intro }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = (await localWords(CARD_WORDS)).otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-snow">
      <div className="wrap flex flex-col gap-8 py-15 max-md:py-11">
        <SectionHeading id="other-treks-h" eyebrow={eyebrow ?? words.eyebrow} title={title || words.title}>
          {intro && <p className="m-0 text-base leading-6.75 text-text">{intro}</p>}
        </SectionHeading>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {treks.map((trek) => (
            <li key={trek.slug} className="flex">
              <OtherTrekCard trek={trek} />
            </li>
          ))}
        </ul>
        <Link href={(await localRoutes()).treks} className={`${outlineButton} self-center`}>
          {(await localWords(NAV_WORDS)).allTreks}
        </Link>
      </div>
    </section>
  );
};
