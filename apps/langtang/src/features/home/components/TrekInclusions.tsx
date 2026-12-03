import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatPriceRange } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type PointListProps = { title: string; points: readonly HomePoint[]; isIncluded: boolean };

/** One list (design: rust ticks for "Included", muted dashes for "Not included"), each point's note after it. */
const PointList = ({ title, points, isIncluded }: PointListProps) => (
  <div>
    <h3 className="mb-2.5 text-[17px]! font-bold!">{title}</h3>
    <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-[1.45]">
      {points.map((point) => (
        <li key={point.title} className="flex gap-2.5">
          <TrailIcon name={isIncluded ? "check" : "minus"} size={18} className={`mt-0.5 ${isIncluded ? "text-rust" : "text-muted"}`} />
          <span>
            {point.title}
            {point.text && <span className="text-muted">: {point.text}</span>}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

type TrekInclusionsProps = Pick<HomeTrek, "inclusions" | "meals" | "currency">;

/**
 * What the price covers (design: Home, inclusions and exclusions): the two lists side by side, then why meals are paid
 * on the trail, with the trek editor's daily budget (left out without one).
 */
export const TrekInclusions = async ({ inclusions, meals, currency }: TrekInclusionsProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].inclusions;
  return (
    <section aria-labelledby="inclusions-h" id={SECTION_IDS.inclusions} className="card flex flex-col gap-4.5">
      <TripHeading id="inclusions-h" eyebrow={words.eyebrow} title={inclusions.heading} />
      <div className="grid grid-cols-2 gap-6 max-[799px]:grid-cols-1">
        {inclusions.included.length > 0 && <PointList title={words.included} points={inclusions.included} isIncluded />}
        {inclusions.excluded.length > 0 && <PointList title={words.excluded} points={inclusions.excluded} isIncluded={false} />}
      </div>
      {meals?.budget && (
        <div className="rounded-[10px] bg-paper px-5 py-4.5">
          <h3 className="text-base! font-bold!">{words.mealsTitle}</h3>
          <p className="mt-1.5 text-sm text-muted">{words.mealsText(formatPriceRange(meals.budget.min, meals.budget.max, language, currency))}</p>
        </div>
      )}
    </section>
  );
};
