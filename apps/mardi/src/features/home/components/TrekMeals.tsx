import { formatUsd } from "@/lib/format";

import type { HomePoint, HomeTrek } from "../types";
import { Accordion } from "./Accordion";
import { SUBHEADING } from "./contentStyles";
import { PointList } from "./PointList";

/** One list of tips under its small label; nothing when it is empty. */
const TipList = ({ title, points }: { title: string; points: readonly HomePoint[] }) =>
  points.length > 0 && (
    <div className="flex flex-col gap-2">
      <h4 className="eyebrow">{title}</h4>
      <PointList points={points} mark="check" />
    </div>
  );

/**
 * Meals under the cost breakdown, only what the trek editor typed: the daily food budget as a line, and the tips for
 * the trail and the teahouses in an accordion (in the HTML while closed).
 */
export const TrekMeals = ({ meals: { budget, trailTips, teahouseNotes } }: { meals: NonNullable<HomeTrek["meals"]> }) => {
  const hasTips = trailTips.length > 0 || teahouseNotes.length > 0;
  if (!budget && !hasTips) return null;

  return (
    <>
      <h3 className={`${SUBHEADING} mt-5.5`}>Meals on the trek</h3>
      {budget && (
        <p className="m-0 mt-2.5 rounded-[10px] bg-tint px-4 py-3 text-small [--text-measure:none]">
          <strong className="font-bold text-night">Daily food budget:</strong> plan on about{" "}
          <strong className="font-bold text-forest-deep">
            {formatUsd(budget.min)}–{formatUsd(budget.max)} a day
          </strong>{" "}
          for three meals.
        </p>
      )}
      {hasTips && (
        <Accordion title="Food on the trail and in the teahouses">
          <div className="flex flex-col gap-4">
            <TipList title="On the trail" points={trailTips} />
            <TipList title="In the teahouses" points={teahouseNotes} />
          </div>
        </Accordion>
      )}
    </>
  );
};
