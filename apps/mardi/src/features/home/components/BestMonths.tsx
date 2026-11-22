import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import type { RichTextDoc } from "@ttn/ui/lib/richText";

import { SECTION, SECTION_TITLE } from "./contentStyles";
import { HeadingLine } from "./HeadingLine";
import { MonthTiles } from "./MonthTiles";

type BestMonthsProps = { heading: string; line: RichTextDoc; ratings: readonly MonthRating[] };

/**
 * "Dates and availability" (design: V2Home `#dates`): every trek is private and starts on the day chosen, then the
 * twelve months rated from the regions on the route, with the trek's own line from its editor when it has one.
 */
export const BestMonths = ({ heading, line, ratings }: BestMonthsProps) => (
  <section id="dates" aria-labelledby="dates-h" className={SECTION}>
    <h2 id="dates-h" className={SECTION_TITLE}>
      {heading}
    </h2>
    <p className="m-0 mt-2 text-muted">Every trek is private and starts on the day you choose. Green months are the best time to go.</p>
    <HeadingLine doc={line} className="mt-2 flex flex-col gap-2 text-muted" />
    <div className="mt-3.5">
      <MonthTiles ratings={ratings} labelledBy="dates-h" />
    </div>
  </section>
);
