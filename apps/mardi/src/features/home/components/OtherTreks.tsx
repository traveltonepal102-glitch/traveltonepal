import type { HomeTrekCard } from "../types";
import { OtherTrekCard } from "./OtherTrekCard";

type OtherTreksProps = {
  /** The trek on this page (not listed: `treks` are the others). */
  current?: HomeTrekCard | null;
  treks: readonly HomeTrekCard[];
  title?: string;
};

/**
 * The website's other treks on the paper band (design: Similar treks): a card each, three across on a laptop. The
 * website has no list of all its treks, so the design's "View all treks" is left out. Hidden while there are none.
 */
export const OtherTreks = ({ treks, title = "Similar treks" }: OtherTreksProps) => {
  if (treks.length === 0) return null;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="mt-14 scroll-mt-18 bg-paper py-12">
      <div className="wrap">
        <h2 id="other-treks-h" className="section-heading">
          {title}
        </h2>
        <ul className="m-0 mt-4.5 grid list-none gap-5 p-0 sm:grid-cols-2 min-[62.5625rem]:grid-cols-3">
          {treks.map((trek) => (
            <li key={trek.slug}>
              <OtherTrekCard trek={trek} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
