import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { localWords } from "@/lib/i18n/localWords";

import { BLOCK_WORDS } from "../words/blockWords";
import { SECTION, SECTION_TITLE } from "./contentStyles";
import { HeadingLine } from "./HeadingLine";
import { MonthTiles } from "./MonthTiles";

type BestMonthsProps = { heading: string; line: RichTextDoc; ratings: readonly MonthRating[] };

/**
 * "Dates and availability" (design: V2Home `#dates`): every trek is private and starts on the day chosen, then the
 * twelve months rated in the trek editor (the trek's own best months), with the trek's own line from its editor when it has one.
 */
export const BestMonths = async ({ heading, line, ratings }: BestMonthsProps) => {
  const { months: words } = await localWords(BLOCK_WORDS);
  return (
    <section id="dates" aria-labelledby="dates-h" className={SECTION}>
      <h2 id="dates-h" className={SECTION_TITLE}>
        {heading}
      </h2>
      <p className="m-0 mt-2 text-muted">{words.text}</p>
      <HeadingLine doc={line} className="mt-2 flex flex-col gap-2 text-muted" />
      <div className="mt-3.5">
        <MonthTiles ratings={ratings} labelledBy="dates-h" />
      </div>
    </section>
  );
};
