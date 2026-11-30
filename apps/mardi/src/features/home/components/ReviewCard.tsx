import { localWords } from "@/lib/i18n/localWords";

import type { HomeReview } from "../types";
import { TRUST_WORDS } from "../words/trustWords";
import { SUBHEADING } from "./contentStyles";
import { ReviewStars } from "./ReviewStars";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review from Google or Tripadvisor, word for word (design: Reviews): the name and stars, the text cut after five
 * lines, and the site it is from, linking to the whole review.
 */
export const ReviewCard = async ({ review }: { review: HomeReview }) => {
  const words = (await localWords(TRUST_WORDS)).review;
  const site = words.site(SITE_NAMES[review.source]);
  return (
    <article className="card flex h-full flex-col p-4 [--text-measure:none]">
      <div className="flex items-center justify-between gap-2.5">
        <h3 className={SUBHEADING}>{review.name}</h3>
        <ReviewStars rating={review.rating} />
      </div>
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
