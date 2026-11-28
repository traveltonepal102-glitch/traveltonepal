import { MONTH_NAMES } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";

import type { HomeTrek } from "../types";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

const RATING: Record<MonthRating, { tile: string; words: string }> = {
  best: { tile: "bg-panda text-ink", words: "Best" },
  possible: { tile: "bg-fur text-mahogany", words: "Possible" },
  avoid: { tile: "bg-line text-muted", words: "Not ideal" },
};
const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

type BestMonthsProps = { months: NonNullable<HomeTrek["months"]>; season: string };

/**
 * "Best months to trek" (design: Home, when to go): the season in words, the twelve months as tiles coloured by the
 * region's ratings (the words are there for screen readers too), the legend, and the trek editor's line under it.
 */
export const BestMonths = ({ months, season }: BestMonthsProps) => (
  <section aria-labelledby="months-h" id={SECTION_IDS.pricing} className="card flex flex-col gap-4">
    <TripHeading id="months-h" eyebrow="When to go" title={months.heading}>
      {season && <p className="mt-2.5 text-base leading-[1.65]">{season}.</p>}
    </TripHeading>
    <ul className="m-0 grid list-none grid-cols-12 gap-1.5 p-0 max-[599px]:grid-cols-6">
      {months.ratings.map((rating, month) => (
        <li key={MONTH_NAMES[month]} className={`rounded-[8px] py-3 text-center text-[13px] leading-none font-bold ${RATING[rating].tile}`}>
          <abbr title={MONTH_NAMES[month]} className="no-underline">
            {MONTH_NAMES[month].charAt(0)}
          </abbr>
          <span className="sr-only">: {RATING[rating].words}</span>
        </li>
      ))}
    </ul>
    <p className="flex flex-wrap gap-4.5 text-xs leading-none font-medium text-muted">
      {LEGEND.filter((rating) => months.ratings.includes(rating)).map((rating) => (
        <span key={rating} className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className={`size-2.5 rounded-[2px] ${RATING[rating].tile}`} />
          {RATING[rating].words}
        </span>
      ))}
    </p>
    {!isRichTextEmpty(months.line) && <RichText doc={months.line} className="flex flex-col gap-2 text-sm leading-[1.5]" />}
  </section>
);
