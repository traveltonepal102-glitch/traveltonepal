import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { HeadingLine } from "./HeadingLine";
import { SECTION_WORDS } from "../words/sectionWords";
import { MonthTiles } from "./MonthTiles";

type BestMonthsProps = { heading: string; line: RichTextDoc; ratings: readonly MonthRating[] };

/**
 * The twelve months, rated in the trek editor (the trek's own best months), under the trek's own line (if any). With a line, the chart
 * stands beside it on a laptop and stays in view while the line is read (a long month-by-month text left the right
 * half of the band empty); without one, the chart runs the band's width under the heading.
 */
export const BestMonths = async ({ heading, line, ratings }: BestMonthsProps) => {
  const words = (await localWords(SECTION_WORDS)).months;
  const hasLine = !isRichTextEmpty(line);
  return (
    <section
      aria-labelledby="months-h"
      id="months"
      className={hasLine ? "grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14" : "flex flex-col gap-6"}
    >
      <SectionHeading id="months-h" eyebrow={words.eyebrow} title={heading}>
        <HeadingLine doc={line} />
      </SectionHeading>
      <div className={hasLine ? "lg:sticky lg:top-24" : ""}>
        <MonthTiles ratings={ratings} isBeside={hasLine} />
      </div>
    </section>
  );
};
