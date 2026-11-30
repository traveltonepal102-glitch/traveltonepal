import type { SiteCurrency } from "@ttn/config/siteLanguage";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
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
export const TrekMeals = async ({ meals: { budget, trailTips, teahouseNotes }, currency }: { meals: NonNullable<HomeTrek["meals"]>; currency: SiteCurrency }) => {
  const hasTips = trailTips.length > 0 || teahouseNotes.length > 0;
  if (!budget && !hasTips) return null;
  const words = SECTION_WORDS[await currentLanguage()].meals;

  return (
    <>
      <h3 className={`${SUBHEADING} mt-5.5`}>{words.title}</h3>
      {budget && (
        <p className="m-0 mt-2.5 rounded-[10px] bg-tint px-4 py-3 text-small [--text-measure:none]">
          <strong className="font-bold text-night">{words.budget}</strong> {words.budgetBefore}{" "}
          <strong className="font-bold text-forest-deep">{words.budgetAmount(budget.min, budget.max, currency)}</strong> {words.budgetAfter}
        </p>
      )}
      {hasTips && (
        <Accordion title={words.tips}>
          <div className="flex flex-col gap-4">
            <TipList title={words.trailTips} points={trailTips} />
            <TipList title={words.teahouseNotes} points={teahouseNotes} />
          </div>
        </Accordion>
      )}
    </>
  );
};
