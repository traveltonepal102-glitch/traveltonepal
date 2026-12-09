import { ExternalIcon } from "./ExternalIcon";
import { GoogleLogo } from "./GoogleLogo";
import { GoogleStars } from "./GoogleStars";
import type { GoogleReviewWords } from "../lib/googleReviewWords";

type GoogleRatingBarProps = {
  /** The website's own review page's rating (typed from Google in the admin); null: the bar shows only the links. */
  rating: { value: number; count: number } | null;
  /** The rating with one decimal in the page's language, e.g. "4.9" or "4,9". */
  ratingLabel: string;
  /** The website's own review page on Google ("See all reviews"); "" for none. */
  profileUrl: string;
  /** Where "Write a review" goes (the website's /review route); null: no button. */
  writeHref: string | null;
  words: GoogleReviewWords;
  className?: string;
};

const PILL =
  "inline-flex min-h-10 items-center gap-2 rounded-full px-4.5 text-sm font-semibold no-underline transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue";

/**
 * The top of the reviews as Google shows a business's rating (decided 2026-12-08): the "G", "Google Reviews", the
 * rating, its stars and the count (linking to the review page), then "See all reviews on Google" and "Write a review".
 */
export const GoogleRatingBar = ({ rating, ratingLabel, profileUrl, writeHref, words, className = "" }: GoogleRatingBarProps) => {
  const summary = (
    <>
      <GoogleLogo size={34} className="flex-none" />
      <span className="flex flex-col gap-1">
        <span className="text-[15px] leading-none font-semibold">{words.googleReviews}</span>
        {rating && (
          <span aria-hidden="true" className="flex flex-wrap items-center gap-2">
            <span className="text-[26px] leading-none font-semibold">{ratingLabel}</span>
            <GoogleStars rating={rating.value} size={18} />
            <span className="text-sm text-google-grey">{words.count(rating.count)}</span>
          </span>
        )}
        {rating && <span className="sr-only">{words.ratingLabel(ratingLabel, rating.count)}</span>}
      </span>
    </>
  );

  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-solid border-google-line bg-google-surface p-4 text-left text-google-ink ${className}`}>
      {profileUrl ? (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-md text-inherit no-underline hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-google-blue"
        >
          {summary}
          <span className="sr-only">{words.newTab}</span>
        </a>
      ) : (
        <p className="m-0 flex items-center gap-3">{summary}</p>
      )}
      <div className="flex flex-wrap gap-2.5">
        {profileUrl && (
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={`${PILL} border border-solid border-google-line bg-google-surface text-google-blue hover:bg-google-hover`}>
            {words.readAll}
            <ExternalIcon size={15} />
            <span className="sr-only">{words.newTab}</span>
          </a>
        )}
        {writeHref && (
          <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className={`${PILL} bg-google-blue text-google-surface hover:bg-google-blue-deep`}>
            {words.write}
            <span className="sr-only">{words.newTab}</span>
          </a>
        )}
      </div>
    </div>
  );
};
