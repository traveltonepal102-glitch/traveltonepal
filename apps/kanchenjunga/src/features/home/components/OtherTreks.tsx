import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = { current: HomeTrekCard | null; treks: readonly HomeTrekCard[]; eyebrow?: string; title?: string };

/**
 * The website's other treks (design: Main, "other treks"): a card each, three across on a laptop, on the snow band. The
 * eyebrow and title default to the page's language's words. Hidden while there are none.
 */
export const OtherTreks = async ({ treks, eyebrow, title }: OtherTreksProps) => {
  if (treks.length === 0) return null;
  const words = (await localWords(CARD_WORDS)).otherTreks;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-snow">
      <div className="wrap flex flex-col gap-8 py-15 max-md:py-11">
        <SectionHeading id="other-treks-h" eyebrow={eyebrow ?? words.eyebrow} title={title ?? words.title} />
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
          {treks.map((trek) => (
            <li key={trek.slug} className="flex">
              <OtherTrekCard trek={trek} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
