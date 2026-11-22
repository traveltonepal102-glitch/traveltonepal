import { MONTH_NAMES } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

/** Each rating's tile (design: V2Home months, "Best time" on green); always with its word, never colour alone. */
const RATING: Record<MonthRating, { tile: string; name: string; word: string; label: string }> = {
  best: { tile: "border-on-ink-label bg-tint", name: "text-forest-deep", word: "text-forest", label: "Best time" },
  possible: { tile: "border-rule bg-snow", name: "text-text", word: "text-label", label: "Possible" },
  avoid: { tile: "border-dashed border-control bg-shade", name: "text-muted", word: "text-muted", label: "Avoid" },
};

type MonthTilesProps = {
  ratings: readonly MonthRating[];
  /** The heading that names the list, when there is one. */
  labelledBy?: string;
};

/** The twelve months as bordered tiles, six to a row (four up to 1000px, three on a phone): the month and how good it is. */
export const MonthTiles = ({ ratings, labelledBy }: MonthTilesProps) => (
  <ul aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : "Months"} className="m-0 grid list-none grid-cols-6 gap-2 p-0 max-[1000px]:grid-cols-4 max-[640px]:grid-cols-3">
    {ratings.map((rating, month) => (
      <li key={MONTH_NAMES[month]} className={`rounded-[10px] border border-solid px-3 py-2.5 ${RATING[rating].tile}`}>
        <span className={`block leading-normal font-bold ${RATING[rating].name}`}>{MONTH_NAMES[month]}</span>
        <span className={`block text-[13px] leading-4.5 ${RATING[rating].word}`}>{RATING[rating].label}</span>
      </li>
    ))}
  </ul>
);
