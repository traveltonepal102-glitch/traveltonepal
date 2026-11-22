import type { HomeTrek } from "../types";
import { SECTION, SUBHEADING } from "./contentStyles";
import { PointList } from "./PointList";
import { TrekMeals } from "./TrekMeals";

type TrekInclusionsProps = Pick<HomeTrek, "inclusions" | "meals">;

/**
 * The cost breakdown (design: Cost breakdown): the trek editor's heading, what the price includes with green ticks and
 * what it doesn't with red crosses, then how meals work when the trek says so. A list without points is left out.
 */
export const TrekInclusions = ({ inclusions: { heading, included, excluded }, meals }: TrekInclusionsProps) => (
  <section aria-labelledby="inclusions-h" id="inclusions" className={SECTION}>
    <h2 id="inclusions-h" className="section-heading">
      {heading}
    </h2>
    {included.length > 0 && (
      <>
        <h3 className={`${SUBHEADING} mt-3.5`}>What’s included</h3>
        <PointList points={included} mark="yes" className="mt-2.5" />
      </>
    )}
    {excluded.length > 0 && (
      <>
        <h3 className={`${SUBHEADING} mt-5.5`}>What’s not included</h3>
        <PointList points={excluded} mark="no" className="mt-2.5" />
      </>
    )}
    {meals && <TrekMeals meals={meals} />}
  </section>
);
