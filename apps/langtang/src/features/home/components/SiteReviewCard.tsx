import { GoogleLogo } from "@ttn/ui/google-reviews/GoogleLogo";
import type { GoogleReviewWords } from "@ttn/ui/lib/googleReviewWords";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeReview } from "../types";
import { ReviewPhotos } from "./ReviewPhotos";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review in the website's own look (design: Home, a review card on a fur hairline): the reviewer's photo (else
 * their initial), name, stars and when; whose review it is when it is another business's; the words as they were
 * written, folded after four lines; the photos they posted; and "Read on Google", the review itself (in a new tab).
 */
export const SiteReviewCard = ({ review, words }: { review: HomeReview; words: GoogleReviewWords }) => (
  <li className="flex flex-col gap-2.5 rounded-[10px] border border-solid border-fur p-4">
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="relative inline-flex size-13 flex-none items-center justify-center overflow-hidden rounded-full bg-fur text-base font-bold text-mahogany">
        {review.photo ? <SiteImage image={review.photo} sizes="52px" className="object-cover" /> : review.name.charAt(0)}
      </span>
      <div className="min-w-0">
        <p className="text-[15px] leading-[1.2] font-bold">{review.name}</p>
        <p className="mt-0.75 text-[13px] text-panda">
          <span role="img" aria-label={words.stars(review.rating)} className="inline-flex gap-0.5 align-[-2px]">
            {Array.from({ length: review.rating }, (_, star) => (
              <TrailIcon key={star} name="star" size={13} className="fill-panda" />
            ))}
          </span>{" "}
          <span className="text-xs text-muted">{review.when}</span>
        </p>
        {review.business && <p className="mt-0.5 truncate text-xs text-muted">{words.reviewOf(review.business)}</p>}
      </div>
    </div>
    <ClampedText lines={4} className="text-sm leading-[1.6] text-muted">
      <blockquote cite={review.url} className="m-0">
        “{review.text}”
      </blockquote>
    </ClampedText>
    <ReviewPhotos photos={review.photos} reviewerName={review.name} />
    <div className="mt-auto flex items-center justify-between gap-3 border-0 border-t border-solid border-sand pt-2.5">
      <a
        href={review.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={words.readOnLabel(review.name, SITE_NAMES[review.source])}
        className="inline-flex min-h-8 items-center gap-1.5 text-[13px] font-bold text-glacier-deep no-underline hover:underline"
      >
        {words.readOn(SITE_NAMES[review.source])}
        <TrailIcon name="external" size={14} />
      </a>
      {review.source === "google" && <GoogleLogo size={18} />}
    </div>
  </li>
);
