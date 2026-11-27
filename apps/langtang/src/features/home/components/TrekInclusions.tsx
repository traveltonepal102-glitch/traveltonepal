import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import Image from "next/image";

import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomePoint, HomeTrek } from "../types";
import { TrekMeals } from "./TrekMeals";

type PointCardProps = { title: string; points: readonly HomePoint[]; isIncluded: boolean };

/** One list as a card (design: white "Included" with rust ticks, fur "Not included" with mahogany dashes). */
const PointCard = ({ title, points, isIncluded }: PointCardProps) => (
  <div className={`rounded-lg p-6 ${isIncluded ? "border border-solid border-line bg-snow" : "bg-fur"}`}>
    <h3 className="mb-3.5 text-[22px]">{title}</h3>
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {points.map((point) => (
        <li key={point.title} className="flex gap-3">
          <TrailIcon name={isIncluded ? "check" : "minus"} size={20} className={`mt-0.75 ${isIncluded ? "text-rust" : "text-mahogany"}`} />
          <span>
            <strong>{point.title}</strong>
            {point.text && <span className="block text-[15px] text-muted">{point.text}</span>}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

type TrekInclusionsProps = Pick<HomeTrek, "inclusions" | "meals"> & { packing: HomeTrek["packing"] };

/**
 * What the price covers (design: Home, "Honest pricing"): the included and not-included lists side by side, then the
 * red panda's tip (the trek editor's line under the packing list) and why meals are paid on the trail.
 */
export const TrekInclusions = ({ inclusions, meals, packing }: TrekInclusionsProps) => (
  <section aria-labelledby="inclusions-h" id="inclusions" className="flex flex-col gap-7">
    <SectionHeading id="inclusions-h" eyebrow="Honest pricing" title={inclusions.heading} />
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4">
      {inclusions.included.length > 0 && <PointCard title="Included" points={inclusions.included} isIncluded />}
      {inclusions.excluded.length > 0 && <PointCard title="Not included" points={inclusions.excluded} isIncluded={false} />}
    </div>
    {!isRichTextEmpty(packing.line) && (
      <div className="flex flex-wrap items-center gap-4 rounded-lg bg-mist px-5.5 py-4.5">
        <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="56px" className="size-14 flex-none object-contain" />
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1">
          <strong>The red panda says:</strong>
          <RichText doc={packing.line} className="flex flex-col gap-2" />
        </div>
      </div>
    )}
    {meals && <TrekMeals meals={meals} />}
  </section>
);
