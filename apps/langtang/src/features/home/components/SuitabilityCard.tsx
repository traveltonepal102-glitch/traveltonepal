import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/**
 * "Is the trek for you?" (design: Home, trekker suitability guide): the trek editor's heading and intro, then its points
 * as one honest checklist on paper, each point's title in bold before its text.
 */
export const SuitabilityCard = async ({ suitability }: { suitability: HomeTrek["suitability"] }) => {
  const words = (await localWords(SECTION_WORDS)).suitability;
  return (
    <section aria-labelledby="fit-h" id={SECTION_IDS.suitability} className="card flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <TripHeading id="fit-h" eyebrow={words.eyebrow} title={suitability.heading} />
        <span className="pill flex-none bg-leaf text-leaf-ink max-[599px]:hidden">{words.pill}</span>
      </div>
      {suitability.intro && <p className="text-[15px] leading-[1.6] text-muted">{suitability.intro}</p>}
      <ul className="m-0 flex list-none flex-col gap-3 rounded-[10px] bg-paper px-5.5 py-5 text-[15px] leading-[1.55]">
        {suitability.points.map((point) => (
          <li key={point.title}>
            <strong>{point.title}:</strong> {point.text}
          </li>
        ))}
      </ul>
    </section>
  );
};
