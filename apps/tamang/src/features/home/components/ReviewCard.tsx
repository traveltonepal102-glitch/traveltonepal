import { GoogleLogo } from "@ttn/ui/google-reviews/GoogleLogo";
import type { GoogleReviewWords } from "@ttn/ui/lib/googleReviewWords";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeReview } from "../types";
import { ReviewPhotos } from "./ReviewPhotos";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review (design: Main, a review card with a hairline): the photos the reviewer posted with it across the top; clay
 * stars and when; the words as they were written, folded after five lines; the reviewer's photo (else their initial)
 * and name, with whose review it is when it is another business's; and "Read on Google", the review itself (its link
 * from the admin, in a new tab).
 */
export const ReviewCard = ({ review, words }: { review: HomeReview; words: GoogleReviewWords }) => (
  <li className="flex flex-col overflow-hidden rounded-md border border-solid border-line">
    <ReviewPhotos photos={review.photos} reviewerName={review.name} />
    <div className="flex flex-1 flex-col gap-2.5 p-4.5">
      <p className="flex flex-wrap items-center justify-between gap-2">
        <span role="img" aria-label={words.stars(review.rating)} className="tracking-[3px] text-rust">
          {"★".repeat(review.rating)}
        </span>
        <span className="text-xs text-muted">{review.when}</span>
      </p>
      <ClampedText className="text-[15px] leading-[1.6] text-muted">
        <blockquote className="m-0">“{review.text}”</blockquote>
      </ClampedText>
      <div className="mt-auto flex items-center gap-2.5 pt-1">
        <span aria-hidden="true" className="relative inline-flex size-9 flex-none items-center justify-center overflow-hidden rounded-full bg-sand font-display text-[15px] font-semibold text-mahogany">
          {review.photo ? <SiteImage image={review.photo} sizes="36px" className="object-cover" /> : review.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <strong className="font-display text-base leading-[1.3] font-semibold">{review.name}</strong>
          {review.business && <p className="truncate text-xs text-muted">{words.reviewOf(review.business)}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-0 border-t border-solid border-line-soft pt-2">
        <a
          href={review.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={words.readOnLabel(review.name, SITE_NAMES[review.source])}
          className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold no-underline hover:underline"
        >
          {words.readOn(SITE_NAMES[review.source])}
          <TrailIcon name="external" size={14} />
        </a>
        {review.source === "google" && <GoogleLogo size={18} />}
      </div>
    </div>
  </li>
);
