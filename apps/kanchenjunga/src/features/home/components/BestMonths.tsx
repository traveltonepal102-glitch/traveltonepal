import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import { SECTION_WORDS } from "../words/sectionWords";
import { HeadingLine } from "./HeadingLine";
import { MonthTiles } from "./MonthTiles";

type BestMonthsProps = { heading: string; line: RichTextDoc; ratings: readonly MonthRating[] };

/**
 * The best months (design: Main, under the route map): the heading and the trek's own line on the left, the twelve
 * months rated in the trek editor as bars beside them.
 */
export const BestMonths = async ({ heading, line, ratings }: BestMonthsProps) => {
  const { eyebrow } = (await localWords(SECTION_WORDS)).months;
  return (
    <section aria-labelledby="months-h" id="months" className="flex flex-wrap items-end gap-x-12 gap-y-5">
      <div className="flex min-w-0 flex-[0_1_380px] flex-col gap-2.5 text-base leading-6.75 text-text max-lg:flex-auto">
        <span className="eyebrow">
          <TrailIcon name="sun" size={18} />
          {eyebrow}
        </span>
        <h2 id="months-h" className="text-[26px]! leading-8!">
          {heading}
        </h2>
        <HeadingLine doc={line} />
      </div>
      <div className="min-w-0 flex-[1_1_480px]">
        <MonthTiles ratings={ratings} />
      </div>
    </section>
  );
};
