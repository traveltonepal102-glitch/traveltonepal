import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { SECTION_WORDS } from "../words/sectionWords";
import { HeadingLine } from "./HeadingLine";
import { MonthTiles } from "./MonthTiles";

type BestMonthsProps = { heading: string; line: RichTextDoc; ratings: readonly MonthRating[] };

/** The twelve months, rated in the trek editor (the trek's own best months), under the trek's own line (if any). */
export const BestMonths = async ({ heading, line, ratings }: BestMonthsProps) => {
  const { eyebrow } = (await localWords(SECTION_WORDS)).months;
  return (
    <section aria-labelledby="months-h" id="months" className="flex flex-col gap-6">
      <SectionHeading id="months-h" eyebrow={eyebrow} title={heading}>
        <HeadingLine doc={line} />
      </SectionHeading>
      <MonthTiles ratings={ratings} />
    </section>
  );
};
