import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeReview } from "../types";
import { TRUST_WORDS } from "../words/trustWords";
import { SUBHEADING } from "./contentStyles";
import { ReviewStars } from "./ReviewStars";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review from Google or Tripadvisor, word for word (design: Reviews): the name and stars, whose review it is when it
 * is another business's, the text cut after five lines, and the site it is from, linking to the whole review.
 */
export const ReviewCard = async ({ review }: { review: HomeReview }) => {
  const language = await currentLanguage();
  const words = TRUST_WORDS[language].review;
  const site = words.site(SITE_NAMES[review.source]);
  return (
    <article className="card flex h-full flex-col p-4 [--text-measure:none]">
      <div className="flex items-center justify-between gap-2.5">
        <h3 className={SUBHEADING}>{review.name}</h3>
        <ReviewStars rating={review.rating} />
      </div>
      {review.business && <p className="m-0 mt-0.5 truncate text-fine text-muted">{GOOGLE_REVIEW_WORDS[language].reviewOf(review.business)}</p>}
      <p className="m-0 mt-2 line-clamp-5 text-small text-text-soft">{review.text}</p>
      <p className="m-0 mt-auto pt-2 text-fine text-muted">
        {review.url ? (
          <a href={review.url} target="_blank" rel="noopener noreferrer" className="text-muted underline-offset-2 hover:text-forest hover:underline">
            {site}
            <span className="sr-only">{words.readWhole(review.name)}</span>
          </a>
        ) : (
          site
        )}
      </p>
    </article>
  );
};
