import { MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { isRichTextEmpty } from "@ttn/ui/lib/richText";

import { RichText } from "@/components/shared/RichText";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/** Design: best in charcoal, possible in light stone, not ideal white in a stone outline. */
const TILES: Record<MonthRating, string> = {
  best: "bg-night text-on-night",
  possible: "bg-on-night-muted text-night",
  avoid: "border border-solid border-stone bg-snow text-muted",
};
const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

type BestMonthsProps = { months: NonNullable<HomeTrek["months"]>; season: string };

/**
 * When to go (design: Main, best months card): the season in words, the twelve months as tiles coloured by the trek's
 * own ratings (the words are there for screen readers too), the legend, and the trek editor's line under it.
 */
export const BestMonths = async ({ months, season }: BestMonthsProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].months;
  const names = monthNames(language);
  return (
    <section aria-labelledby="months-h" id={SECTION_IDS.pricing} className="card flex flex-col gap-4">
      <TripHeading id="months-h" eyebrow={words.eyebrow} title={months.heading}>
        {season && <p className="mt-2.5">{season}.</p>}
      </TripHeading>
      {!isRichTextEmpty(months.line) && <RichText doc={months.line} className="flex flex-col gap-2" />}
      <ul className="m-0 grid list-none grid-cols-12 gap-1 p-0">
        {months.ratings.map((rating, month) => (
          <li key={MONTH_NAMES[month]} title={`${names[month]}: ${words.ratings[rating]}`} className={`flex h-10 items-center justify-center rounded-sm font-display text-sm leading-none font-semibold ${TILES[rating]}`}>
            <span aria-hidden="true">{names[month]?.charAt(0)}</span>
            <span className="sr-only">
              {names[month]}: {words.ratings[rating]}
            </span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted">
        {LEGEND.filter((rating) => months.ratings.includes(rating)).map((rating) => (
          <span key={rating} className="inline-flex items-center gap-2">
            <span aria-hidden="true" className={`size-3.5 rounded-sm ${TILES[rating]}`} />
            {words.ratings[rating]}
          </span>
        ))}
      </p>
    </section>
  );
};
