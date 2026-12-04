import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

/**
 * Is the trek for you? (a card in the design's language): the trek editor's heading and intro, then its points as one
 * honest checklist, each with a short clay dash (as the design's homestay tips) and its title in bold before its text.
 */
export const SuitabilityCard = async ({ suitability }: { suitability: HomeTrek["suitability"] }) => {
  const words = (await localWords(SECTION_WORDS)).suitability;
  return (
    <section aria-labelledby="fit-h" id={SECTION_IDS.suitability} className="card flex flex-col gap-4">
      <TripHeading id="fit-h" eyebrow={words.eyebrow} title={suitability.heading}>
        {suitability.intro && <p className="mt-2.5 text-muted">{suitability.intro}</p>}
      </TripHeading>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-base leading-normal">
        {suitability.points.map((point) => (
          <li key={point.title} className="flex items-baseline gap-3">
            <span aria-hidden="true" className="h-px w-4.5 flex-none -translate-y-1.25 bg-rust" />
            <span>
              <strong>{point.title}:</strong> <span className="text-muted">{point.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
