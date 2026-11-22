import type { HomeTrek } from "../types";
import { SUBHEADING } from "./contentStyles";
import { PointList } from "./PointList";

type TrekHighlightsProps = {
  highlights: HomeTrek["highlights"];
  /** Its small heading (the trek editor's, design: "Highlights") over the list; leave it out where the page has one. */
  hasHeading?: boolean;
};

/** The trek's highlights under "Trip overview" (design: Highlights): its h3, then the ticked list. Nothing without points. */
export const TrekHighlights = ({ highlights, hasHeading = true }: TrekHighlightsProps) =>
  highlights.points.length > 0 && (
    <div id="highlights" className="scroll-mt-18">
      {hasHeading && <h3 className={`${SUBHEADING} mt-4.5 text-lg`}>{highlights.heading}</h3>}
      <PointList points={highlights.points} mark="check" className="mt-2.5" />
    </div>
  );
