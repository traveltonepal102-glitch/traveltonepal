import { MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CARD_WORDS } from "../words/cardWords";

const TILES: Record<MonthRating, string> = {
  best: "bg-forest text-snow",
  possible: "bg-saffron text-ink",
  avoid: "border border-solid border-line bg-stone text-muted",
};

const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

/** The twelve months as coloured tiles with a legend; colour always comes with the words for screen readers. */
export const MonthTiles = async ({ ratings }: { ratings: readonly MonthRating[] }) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].monthTiles;
  const names = monthNames(language);
  return (
    <>
      <ul className="grid grid-cols-4 gap-1 sm:grid-cols-6 lg:grid-cols-12">
        {ratings.map((rating, month) => (
          <li key={MONTH_NAMES[month]} className={`rounded-lg py-3 text-center text-sm leading-4.5 font-semibold ${TILES[rating]}`}>
            {names[month]}
            <span className="sr-only">: {words[rating]}</span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm leading-5 text-muted">
        {LEGEND.map((rating) => (
          <span key={rating} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3 rounded-[3px] ${TILES[rating]}`} />
            {words[rating]}
          </span>
        ))}
      </p>
    </>
  );
};
