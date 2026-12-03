import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeRating, HomeTop, HomeTrek } from "../types";
import { PAGE_WORDS } from "../words/pageWords";
import { OUTLINE_PILL_SM } from "./contentStyles";
import { ShareButton } from "./ShareButton";

/** The title row's chips (design: `.chip`), links included. */
const CHIP = "chip no-underline";

const STARS = 5;

type HomeTitleProps = { top: HomeTop; trek: HomeTrek | null; rating: HomeRating | null };

/**
 * The title row under the mosaic (design: V2Home TITLE ROW): the H1 (Pages › Home's heading, or the trek's headline),
 * the trek's days and difficulty and its Google reviews (only while the page shows reviews), and on the right the
 * printable map (when the trek has one) and Share.
 */
export const HomeTitle = async ({ top, trek, rating }: HomeTitleProps) => {
  const words = (await localWords(PAGE_WORDS)).title;
  return (
    <div className="mt-5.5 flex flex-wrap items-start justify-between gap-x-6 gap-y-3.5">
      <div className="min-w-0 flex-[1_1_480px]">
        <h1 id="page-h" className="m-0 text-[40px] leading-[1.15] font-bold tracking-[-0.01em] text-night max-[640px]:text-[30px]">
          {top.heading}
        </h1>
        {trek && (
          <ul aria-label={words.glance} className="m-0 mt-2.5 flex list-none flex-wrap gap-2 p-0">
            {trek.days > 0 && (
              <li className={CHIP}>
                <TrailIcon name="clock" size={15} className="text-forest" />
                {words.days(trek.days)}
              </li>
            )}
            {trek.difficulty && (
              <li className={CHIP}>
                <TrailIcon name="mountain" size={15} className="text-forest" />
                {trek.difficulty}
              </li>
            )}
            {rating && rating.count > 0 && (
              <li className="flex">
                <a href="#reviews" className={`${CHIP} hover:border-forest hover:text-night`}>
                  <span aria-hidden="true" className="tracking-[0.05em] text-sun-deep">
                    {"★".repeat(Math.round(Math.min(STARS, rating.rating)))}
                  </span>
                  <span className="sr-only">{words.rated(rating.rating, STARS)}</span>
                  {words.reviews(rating.count)}
                </a>
              </li>
            )}
          </ul>
        )}
      </div>
      {trek && (
        <div className="flex flex-none flex-wrap gap-2">
          {trek.pdfMapUrl && (
            <a href={trek.pdfMapUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={OUTLINE_PILL_SM}>
              <TrailIcon name="download" size={16} />
              {words.pdf}
            </a>
          )}
          <ShareButton title={top.heading} />
        </div>
      )}
    </div>
  );
};
