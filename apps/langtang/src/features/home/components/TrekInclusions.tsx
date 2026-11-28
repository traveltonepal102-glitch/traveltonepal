import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatPrice } from "@/lib/format";

import type { HomePoint, HomeTrek } from "../types";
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

type TrekInclusionsProps = Pick<HomeTrek, "inclusions" | "meals">;

/**
 * What the price covers (design: Home, inclusions and exclusions): the two lists side by side, then why meals are paid
 * on the trail, with the trek editor's daily budget (left out without one).
 */
export const TrekInclusions = ({ inclusions, meals }: TrekInclusionsProps) => (
  <section aria-labelledby="inclusions-h" id={SECTION_IDS.inclusions} className="card flex flex-col gap-4.5">
    <TripHeading id="inclusions-h" eyebrow="Inclusions and exclusions" title={inclusions.heading} />
    <div className="grid grid-cols-2 gap-6 max-[799px]:grid-cols-1">
      {inclusions.included.length > 0 && <PointList title="Included" points={inclusions.included} isIncluded />}
      {inclusions.excluded.length > 0 && <PointList title="Not included" points={inclusions.excluded} isIncluded={false} />}
    </div>
    {meals?.budget && (
      <div className="rounded-[10px] bg-paper px-5 py-4.5">
        <h3 className="text-base! font-bold!">Why our packages exclude meals</h3>
        <p className="mt-1.5 text-sm text-muted">
          You pay about {formatPrice(meals.budget.min)}–{meals.budget.max} a day directly to the teahouse family. You eat what you want, the money stays in the village, and nothing is cooked that nobody eats. Prices rise
          with altitude because every ingredient is carried in.
        </p>
      </div>
    )}
  </section>
);
