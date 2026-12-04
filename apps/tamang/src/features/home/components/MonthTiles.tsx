import { MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CARD_WORDS } from "../words/cardWords";

const RATING: Record<MonthRating, { bar: string; key: string }> = {
  best: { bar: "h-full bg-night", key: "bg-night" },
  possible: { bar: "h-[55%] bg-on-night-muted", key: "bg-on-night-muted" },
  avoid: { bar: "h-[18%] border border-solid border-stone bg-snow", key: "border border-solid border-stone bg-snow" },
};

const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

/** The twelve months as bars, as tall as they are good, in the trek page's month colours; colour always comes with the words for screen readers. */
export const MonthTiles = async ({ ratings }: { ratings: readonly MonthRating[] }) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].monthTiles;
  const names = monthNames(language);
  return (
    <div className="flex flex-col gap-4 rounded-md border border-solid border-line bg-snow p-7 max-sm:p-4">
      <ul className="m-0 grid h-47.5 list-none grid-cols-12 items-end gap-2 p-0 max-sm:gap-1">
        {ratings.map((rating, month) => (
          <li key={MONTH_NAMES[month]} className="flex h-full flex-col justify-end gap-2 text-center">
            <span aria-hidden="true" className="text-xs leading-none text-muted max-sm:hidden">
              {words[rating]}
            </span>
            <span aria-hidden="true" className={`rounded-sm ${RATING[rating].bar}`} />
            <strong className="text-sm leading-none font-semibold text-ink max-sm:text-xs">
              {names[month]}
              <span className="sr-only">: {words[rating]}</span>
            </strong>
          </li>
        ))}
      </ul>
      <p className="m-0 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-5 text-muted">
        {LEGEND.filter((rating) => ratings.includes(rating)).map((rating) => (
          <span key={rating} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3.5 rounded-sm ${RATING[rating].key}`} />
            {words[rating]}
          </span>
        ))}
      </p>
    </div>
  );
};
