import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { MoreToggle } from "./MoreToggle";

/** Tips as a title over a line of text, parted by hairlines; `isFolded` hides them until "Read more". */
const TipList = ({ points, isFolded = false }: { points: readonly HomePoint[]; isFolded?: boolean }) => (
  <ul className={`m-0 list-none p-0 ${isFolded ? "group-data-[open=false]/more:hidden" : ""}`}>
    {points.map((point) => (
      <li key={point.title} className="border-0 border-t border-solid border-line py-2.5">
        <strong className="block text-base leading-5.5 font-semibold text-charcoal">{point.title}</strong>
        {point.text && <p className="m-0 mt-1 text-[15px] leading-5.75 text-muted">{point.text}</p>}
      </li>
    ))}
  </ul>
);

type TrekMealsProps = { meals: NonNullable<HomeTrek["meals"]>; currency: SiteCurrency; language: SiteLanguage };

/**
 * Meals on the trail (design: Main, beside what's included): what a day of food costs, the trail tips, then the teahouse
 * notes behind "Read more" (in the page all along, only hidden).
 */
export const TrekMeals = ({ meals, currency, language }: TrekMealsProps) => {
  const words = SECTION_WORDS[language].meals;
  const tips = meals.trailTips.length > 0 ? meals.trailTips : meals.teahouseNotes;
  const notes = meals.trailTips.length > 0 ? meals.teahouseNotes : [];
  return (
    <div className="min-w-0 rounded-lg border border-solid border-line bg-snow p-5.5 max-sm:p-4.5 md:col-span-2 xl:col-span-1">
      <h3 className="flex items-center gap-2.5 text-[13px]! leading-4.5! font-semibold! tracking-[0.2em] text-rhodo! uppercase">
        <TrailIcon name="heart" size={20} />
        {words.title}
      </h3>
      {meals.budget && (
        <p className="m-0 mt-3 flex flex-wrap items-baseline gap-x-2 text-muted">
          <strong className="text-[28px] leading-9 font-bold text-charcoal">{words.budgetAmount(meals.budget.min, meals.budget.max, currency)}</strong>
          {words.perDay}
        </p>
      )}
      <div className="mt-2.5">
        {notes.length > 0 ? (
          <MoreToggle moreLabel={words.moreNotes} lessLabel={words.lessNotes}>
            <TipList points={tips} />
            <TipList points={notes} isFolded />
          </MoreToggle>
        ) : (
          <TipList points={tips} />
        )}
      </div>
    </div>
  );
};
