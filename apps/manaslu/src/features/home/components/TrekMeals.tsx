import type { SiteCurrency } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { PointList } from "./PointList";

/** A box of tips, in the same look as "Included" above it. */
const TipList = ({
  title,
  points,
}: {
  title: string;
  points: readonly HomePoint[];
}) =>
  points.length > 0 && (
    <div className="flex flex-col gap-3.5 rounded-[14px] border border-solid border-line bg-snow p-6">
      <h3 className="text-xl! leading-6.5!">{title}</h3>
      <PointList points={points} icon="check" iconClass="text-forest" />
    </div>
  );

/** Why meals aren't in the price, what to budget and how food works on the trail. */
export const TrekMeals = async ({ meals, currency }: { meals: NonNullable<HomeTrek["meals"]>; currency: SiteCurrency }) => {
  const words = SECTION_WORDS[await currentLanguage()].meals;
  return (
    <div className="flex flex-col gap-4 rounded-[14px] bg-stone p-6">
      <h3 className="text-xl! leading-6.5!">{words.title}</h3>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-7 gap-y-3.5">
        {words.reasons.map((reason) => (
          <li
            key={reason.title}
            className="flex items-start gap-2.5 text-base leading-6"
          >
            <TrailIcon name="check" size={20} className="mt-0.5 text-forest" />
            <span>
              <strong className="font-semibold text-ink">{reason.title}.</strong>{" "}
              {reason.text}
            </span>
          </li>
        ))}
      </ul>
      {meals.budget && (
        <p className="flex items-start gap-2.5 rounded-[10px] border border-solid border-saffron-line bg-saffron-tint px-4 py-3 text-base leading-6 text-saffron-ink">
          <TrailIcon name="tag" className="mt-0.75" />
          <span>
            <strong className="font-semibold">{words.budget}</strong> {words.budgetText(meals.budget.min, meals.budget.max, currency)}
          </span>
        </p>
      )}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        <TipList title={words.trailTips} points={meals.trailTips} />
        <TipList title={words.teahouseNotes} points={meals.teahouseNotes} />
      </div>
    </div>
  );
};
