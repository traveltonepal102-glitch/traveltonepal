import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { MoreToggle } from "./MoreToggle";

/** Points shown before "Show all": two rows of the grid. */
const FIRST_POINTS = 4;

type TrekSuitabilityProps = {
  suitability: HomeTrek["suitability"];
  /** The trek's difficulty ("Strenuous"): a box beside the heading, left out when blank. */
  difficulty?: string;
};

/**
 * "Is this trek for you?" (design: Main, "suitability with read more"): the trek editor's points as cards two across,
 * each with a tick; after the first four, "Show all" (the rest are in the page, only hidden).
 */
export const TrekSuitability = async ({ suitability, difficulty }: TrekSuitabilityProps) => {
  const words = (await localWords(SECTION_WORDS)).suitability;
  const hasMore = suitability.points.length > FIRST_POINTS;
  const points = (
    <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2">
      {suitability.points.map((point, index) => (
        <li key={point.title} className={`flex gap-3.5 rounded-lg border border-solid border-line bg-white p-4.5 max-sm:p-4 ${index >= FIRST_POINTS ? "group-data-[open=false]/more:hidden" : ""}`}>
          <span aria-hidden="true" className="inline-flex size-9 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo">
            <TrailIcon name="check" size={24} />
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <h3 className="text-[17px]! leading-5.5!">{point.title}</h3>
            <p className="m-0 text-[15px] leading-6 text-muted">{point.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="suitability-h" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="max-w-160 min-w-0 flex-[1_1_480px]">
          <SectionHeading id="suitability-h" eyebrow={words.eyebrow} title={suitability.heading}>
            {suitability.intro && <p className="m-0 text-base leading-6.75 text-text">{suitability.intro}</p>}
          </SectionHeading>
        </div>
        {difficulty && (
          <p className="m-0 flex flex-none flex-col gap-1 rounded-lg bg-rhodo-tint px-5 py-3.5">
            <span className="text-xs leading-4 font-semibold tracking-[0.2em] text-rhodo-deep uppercase">{words.difficulty}</span>
            <strong className="text-[22px] leading-7 font-bold text-charcoal">{difficulty}</strong>
          </p>
        )}
      </div>
      {hasMore ? (
        <MoreToggle moreLabel={words.showAll(suitability.points.length)} lessLabel={words.showLess} isCentered>
          {points}
        </MoreToggle>
      ) : (
        points
      )}
    </section>
  );
};
