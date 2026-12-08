import { MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CARD_WORDS } from "../words/cardWords";

/** Each rating's bar (as tall as the month is good) and its key in the legend. */
const RATING: Record<MonthRating, { bar: string; key: string }> = {
  best: { bar: "h-full bg-rhodo", key: "bg-rhodo" },
  possible: { bar: "h-[62%] bg-rhodo/30", key: "bg-rhodo/30" },
  avoid: { bar: "h-[28%] bg-field", key: "bg-field" },
};

const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

/** The twelve months as bars (design: Best months); the colour always comes with the words for screen readers. */
export const MonthTiles = async ({ ratings }: { ratings: readonly MonthRating[] }) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].monthTiles;
  const names = monthNames(language);
  return (
    <div className="flex flex-col gap-3">
      <ul className="m-0 grid list-none grid-cols-12 gap-2 p-0 max-sm:gap-1">
        {ratings.map((rating, month) => (
          <li key={MONTH_NAMES[month]} className="flex flex-col items-center gap-2">
            <span aria-hidden="true" className="flex h-20 w-full items-end max-sm:h-16">
              <span className={`w-full rounded-t ${RATING[rating].bar}`} />
            </span>
            <strong className="text-sm leading-none font-semibold text-charcoal max-sm:text-xs">
              {names[month]}
              <span className="sr-only">: {words[rating]}</span>
            </strong>
          </li>
        ))}
      </ul>
      <p className="m-0 flex flex-wrap gap-x-5 gap-y-2 text-[13px] leading-5 text-muted">
        {LEGEND.filter((rating) => ratings.includes(rating)).map((rating) => (
          <span key={rating} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3 rounded-xs ${RATING[rating].key}`} />
            {words[rating]}
          </span>
        ))}
      </p>
    </div>
  );
};
