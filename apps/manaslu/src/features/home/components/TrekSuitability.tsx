import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";

/** "Is this trek for you?": a list of points, each a card (its title is bold text, not a heading). */
export const TrekSuitability = async ({ suitability }: { suitability: HomeTrek["suitability"] }) => {
  const words = (await localWords(SECTION_WORDS)).suitability;
  return (
    <section aria-labelledby="suitability-h" className="flex flex-col gap-5">
      <SectionHeading id="suitability-h" eyebrow={words.eyebrow} title={suitability.heading}>
        {suitability.intro && <p>{suitability.intro}</p>}
      </SectionHeading>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
        {suitability.points.map((point) => (
          <li key={point.title} className="flex items-start gap-3.5 rounded-[14px] border border-solid border-line p-5">
            <span aria-hidden="true" className="inline-flex size-11 flex-none items-center justify-center rounded-[10px] bg-forest-tint text-forest">
              <TrailIcon name="check" size={22} />
            </span>
            <div className="flex flex-col gap-1">
              <strong className="text-[17px] leading-6 font-semibold text-ink">{point.title}</strong>
              <p className="text-[15px] leading-5.75">{point.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
