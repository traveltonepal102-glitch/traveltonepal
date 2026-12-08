import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { PointList } from "./PointList";
import { TrekMeals } from "./TrekMeals";

type TrekInclusionsProps = Pick<HomeTrek, "inclusions" | "meals" | "currency">;

type PointCardProps = { title: string; points: readonly HomePoint[]; isIncluded: boolean };

/** One list as a card (design: "What's covered" and "Not included"): its mark and title, then the points. */
const PointCard = ({ title, points, isIncluded }: PointCardProps) => (
  <div className="min-w-0 rounded-lg border border-solid border-line bg-white p-5.5 max-sm:p-4.5">
    <h3 className="mb-1 flex items-center gap-2.5 text-lg! leading-6!">
      <span aria-hidden="true" className={`inline-flex size-8 flex-none items-center justify-center rounded-brand ${isIncluded ? "bg-rhodo-tint text-rhodo" : "bg-snow text-muted"}`}>
        <TrailIcon name={isIncluded ? "check" : "close"} size={20} />
      </span>
      {title}
    </h3>
    <PointList points={points} icon={isIncluded ? "check" : "close"} iconClass={isIncluded ? "border-rhodo text-rhodo" : "border-muted text-muted"} />
  </div>
);

/**
 * What the price covers and what it doesn't (design: Main, "inclusions + meals"): a card each, side by side, and beside
 * them the meals on the trail with their daily budget.
 */
export const TrekInclusions = async ({ inclusions, meals, currency }: TrekInclusionsProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].inclusions;
  return (
    <section aria-labelledby="inclusions-h" id="inclusions" className="flex flex-col gap-7">
      <SectionHeading id="inclusions-h" eyebrow={words.eyebrow} title={inclusions.heading} />
      <div className={`grid grid-cols-1 items-start gap-4 md:grid-cols-2 ${meals ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_360px]" : ""}`}>
        {inclusions.included.length > 0 && <PointCard title={words.included} points={inclusions.included} isIncluded />}
        {inclusions.excluded.length > 0 && <PointCard title={words.excluded} points={inclusions.excluded} isIncluded={false} />}
        {meals && <TrekMeals meals={meals} currency={currency} language={language} />}
      </div>
    </section>
  );
};
