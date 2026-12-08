import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES } from "@/lib/routes";

import type { HomeRating } from "../types";
import type { CARD_WORDS } from "../words/cardWords";
import { GoogleStars } from "./GoogleStars";

type GoogleRatingBarProps = {
  /** The overall rating typed from Google in the admin; without one the bar shows only the links. */
  rating: HomeRating | null;
  /** Shown with one decimal in the page's language, e.g. "4.9" or "4,9". */
  ratingLabel: string;
  /** The Google profile (Site settings), else nothing links there. */
  profileUrl: string;
  /** Whether Site settings has a review link: "Write a review" goes through /review to it. */
  canWrite: boolean;
  words: (typeof CARD_WORDS)["en"]["reviews"];
};

const PILL = "inline-flex min-h-10 items-center gap-2 rounded-full px-4.5 text-sm font-semibold no-underline transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/**
 * The top of the reviews as Google shows a business's rating (decided 2026-12-08): the "G", "Google Reviews", the
 * rating, its stars and the count (linking to the profile), then "See all reviews on Google" and "Write a review".
 */
export const GoogleRatingBar = ({ rating, ratingLabel, profileUrl, canWrite, words }: GoogleRatingBarProps) => {
  const summary = (
    <>
      <GoogleLogo size={34} className="flex-none" />
      <span className="flex flex-col gap-1">
        <span className="text-[15px] leading-none font-semibold">{words.googleReviews}</span>
        {rating && (
          <span aria-hidden="true" className="flex flex-wrap items-center gap-2">
            <span className="text-[26px] leading-none font-semibold">{ratingLabel}</span>
            <GoogleStars rating={rating.rating} size={18} />
            <span className="text-sm text-google-grey">{words.count(rating.count)}</span>
          </span>
        )}
        {rating && <span className="sr-only">{words.ratingLabel(ratingLabel, rating.count)}</span>}
      </span>
    </>
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-solid border-google-line bg-snow p-4 text-google-ink">
      {profileUrl ? (
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-md text-inherit no-underline hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
          {summary}
          <span className="sr-only">{words.newTab}</span>
        </a>
      ) : (
        <p className="flex items-center gap-3">{summary}</p>
      )}
      <div className="flex flex-wrap gap-2.5">
        {profileUrl && (
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={`${PILL} border border-solid border-google-line bg-snow text-google-blue hover:bg-mist`}>
            {words.readAll}
            <TrailIcon name="external" size={15} />
            <span className="sr-only">{words.newTab}</span>
          </a>
        )}
        {canWrite && (
          // "/review" is the same address in every language.
          <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className={`${PILL} bg-google-blue text-snow hover:bg-google-blue-deep`}>
            {words.write}
            <span className="sr-only">{words.newTab}</span>
          </a>
        )}
      </div>
    </div>
  );
};
