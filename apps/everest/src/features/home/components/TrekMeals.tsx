import { ClampedText } from "@/components/shared/ClampedText";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { formatPrice } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomePoint, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { PointList } from "./PointList";

/** Why meals are paid on the trail: the same company policy on every trek, each reason (sectionWords) with its own icon. */
const REASON_ICONS: readonly TrailIconName[] = ["utensils", "home", "receipt", "leaf"];

/** A box of tips, in the same look as the included points above it. */
const TipList = ({
  title,
  points,
}: {
  title: string;
  points: readonly HomePoint[];
}) =>
  points.length > 0 && (
    <div className="flex flex-col gap-3.5 rounded-[20px] border border-solid border-line bg-snow p-6 text-text">
      <h3 className="text-xl! leading-6.5!">{title}</h3>
      <PointList points={points} icon="check" iconClass="text-ocean" />
    </div>
  );

/** Why meals aren't in the price, what to budget and how food works on the trail, in the page's language and the trek's currency. */
export const TrekMeals = async ({ meals }: { meals: NonNullable<HomeTrek["meals"]> }) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].meals;
  return (
    <div className="flex flex-col gap-4 rounded-[20px] bg-ocean p-7 text-on-ocean-muted max-sm:p-5">
      <h3 className="text-[22px]! leading-7! text-snow!">{words.title}</h3>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-x-7 gap-y-3.5">
        {words.reasons.map((reason, index) => (
          <li
            key={reason.title}
            className="flex items-start gap-2.5 text-base leading-6"
          >
            <TrailIcon name={REASON_ICONS[index] ?? "check"} size={20} className="mt-0.5 flex-none text-glacier" />
            <span>
              <strong className="font-semibold text-snow">{reason.title}.</strong>{" "}
              {reason.text}
            </span>
          </li>
        ))}
      </ul>
      {meals.budget && (
        <p className="m-0 flex max-w-none items-start gap-2.5 rounded-xl bg-white/10 px-4 py-3 text-base leading-6 text-snow">
          <TrailIcon name="tag" className="mt-0.75 text-glacier" />
          <span>
            <strong className="font-semibold">{words.budget}</strong> {words.budgetBefore}{" "}
            <strong className="text-glacier">{words.budgetAmount(formatPrice(meals.budget.min, meals.budget.currency, language), formatPrice(meals.budget.max, meals.budget.currency, language))}</strong>{" "}
            {words.budgetAfter}
          </span>
        </p>
      )}
      {(meals.trailTips.length > 0 || meals.teahouseNotes.length > 0) && (
        // The tips are long: their first lines, then the button to read on (all of them are in the page for search engines).
        <ClampedText lines={13} className="text-base leading-6" buttonClassName="text-glacier hover:text-snow">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
            <TipList title={words.trailTips} points={meals.trailTips} />
            <TipList title={words.teahouseNotes} points={meals.teahouseNotes} />
          </div>
        </ClampedText>
      )}
    </div>
  );
};
