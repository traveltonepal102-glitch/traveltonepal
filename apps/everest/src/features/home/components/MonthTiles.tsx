import { formatBestMonths, MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { CARD_WORDS } from "../words/cardWords";

const RATING: Record<MonthRating, { bar: string; key: string }> = {
  best: { bar: "h-full bg-ocean", key: "bg-ocean" },
  possible: { bar: "h-[55%] bg-glacier", key: "bg-glacier" },
  avoid: { bar: "h-[18%] border-[1.5px] border-dashed border-field bg-transparent", key: "border-[1.5px] border-dashed border-field" },
};

const LEGEND: readonly MonthRating[] = ["best", "possible", "avoid"];

type MonthTilesProps = {
  ratings: readonly MonthRating[];
  /** Beside the section's text on a laptop: too narrow for a word over each bar, so the key says what they mean. */
  isBeside?: boolean;
};

/**
 * The twelve months as bars (design: Best months), as tall as they are good, under the best months as a short range
 * ("Mär–Mai, Okt–Nov"); colour always comes with the words for screen readers. Month names in the page's language.
 */
export const MonthTiles = async ({ ratings, isBeside = false }: MonthTilesProps) => {
  const language = await currentLanguage();
  const months = monthNames(language);
  const words = CARD_WORDS[language].months;
  const bestMonths = formatBestMonths(ratings, language);
  return (
    <div className="flex flex-col gap-5 rounded-[20px] border border-solid border-line bg-snow p-7 max-sm:p-4">
      {bestMonths && (
        <p className="m-0 flex flex-col gap-1 border-0 border-b border-solid border-line pb-4">
          <span className="eyebrow">{words.best}</span>
          <strong className="font-display text-2xl leading-8 font-semibold text-ink">{bestMonths}</strong>
        </p>
      )}
      <ul className="m-0 grid h-47.5 list-none grid-cols-12 items-end gap-2 p-0 max-sm:gap-1">
        {ratings.map((rating, month) => (
          <li key={MONTH_NAMES[month]} className="flex h-full flex-col justify-end gap-2 text-center">
            <span aria-hidden="true" className={`text-xs leading-none text-muted max-sm:hidden ${isBeside ? "lg:hidden" : ""}`}>
              {words.ratings[rating]}
            </span>
            <span aria-hidden="true" className={`rounded-t-[10px] rounded-b-sm ${RATING[rating].bar}`} />
            <strong className="text-sm leading-none font-semibold text-ink max-sm:text-xs">
              {months[month]}
              <span className="sr-only">: {words.ratings[rating]}</span>
            </strong>
          </li>
        ))}
      </ul>
      <p className="m-0 flex flex-wrap gap-x-5 gap-y-2 text-sm leading-5 text-muted">
        {LEGEND.filter((rating) => ratings.includes(rating)).map((rating) => (
          <span key={rating} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`size-3 rounded-[3px] ${RATING[rating].key}`} />
            {words.ratings[rating]}
          </span>
        ))}
      </p>
    </div>
  );
};
