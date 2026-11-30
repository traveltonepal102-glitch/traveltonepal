import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { Accordion } from "./Accordion";
import { PointList } from "./PointList";

const GRADES = 5;
/** The bars rise from easy to strenuous. */
const BAR_HEIGHTS = ["h-2.5", "h-3.25", "h-4", "h-4.75", "h-5.5"] as const;

/** The trek's grade as five rising bars, the ones up to it filled, and its words ("Moderate · grade 3 of 5"). */
const DifficultyScale = async ({ grade, difficulty }: { grade: number; difficulty: string }) => {
  const words = (await localWords(SECTION_WORDS)).suitability;
  return (
    <div className="flex flex-wrap items-end gap-x-3.5 gap-y-2">
      <span aria-hidden="true" className="flex items-end gap-1">
        {BAR_HEIGHTS.map((height, index) => (
          <span key={height} className={`w-1.5 rounded-[2px] ${height} ${index < grade ? "bg-forest" : "bg-control"}`} />
        ))}
      </span>
      <p className="m-0 text-small font-bold text-night">
        <span className="sr-only">{words.difficulty}</span>
        {words.grade(difficulty, grade, GRADES)}
      </p>
    </div>
  );
};

type TrekSuitabilityProps = {
  suitability: HomeTrek["suitability"];
  /** The trek's grade from 1 to 5 (the trek editor's); without one the scale is left out. */
  grade?: number | null;
  /** The trek's difficulty in words ("Moderate"), beside the grade. */
  difficulty?: string;
  /** Open when the page loads (design: the first topic of "Useful information"). */
  isOpen?: boolean;
};

/**
 * "Is this trek right for you?" as a topic of "Useful information" (design: Good to know): the trek's difficulty, the
 * editor's line and its points, in one accordion headed by the editor's heading.
 */
export const TrekSuitability = ({ suitability, grade, difficulty = "", isOpen = true }: TrekSuitabilityProps) => {
  const hasGrade = typeof grade === "number" && grade >= 1 && grade <= GRADES;
  if (!hasGrade && !suitability.intro && suitability.points.length === 0) return null;

  return (
    <Accordion id="suitability" title={suitability.heading} isHeading isOpen={isOpen}>
      <div className="flex flex-col gap-3.5">
        {hasGrade && <DifficultyScale grade={Math.round(grade)} difficulty={difficulty} />}
        {suitability.intro && <p className="m-0 [--text-measure:none]">{suitability.intro}</p>}
        {suitability.points.length > 0 && <PointList points={suitability.points} mark="check" />}
      </div>
    </Accordion>
  );
};
