import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeReview } from "../types";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review from Google or Tripadvisor (design: Home, a review card): its stars in amber, the words as they were
 * written, cut after five lines, and who wrote it and when, with a link to the original.
 */
export const ReviewCard = ({ review }: { review: HomeReview }) => (
  <figure className="m-0 flex flex-col gap-3.5 rounded-lg border border-solid border-line bg-snow p-6">
    <p role="img" aria-label={`${review.rating} out of 5 stars`} className="flex gap-0.75 text-amber">
      {Array.from({ length: review.rating }, (_, star) => (
        <TrailIcon key={star} name="star" className="fill-amber" />
      ))}
    </p>
    <blockquote className="m-0 line-clamp-5 text-[17px]">“{review.text}”</blockquote>
    <figcaption className="mt-auto flex items-center gap-3 text-sm text-muted">
      <span aria-hidden="true" className="relative inline-flex size-10 flex-none items-center justify-center overflow-hidden rounded-full bg-night font-bold text-snow">
        {review.photo ? <SiteImage image={review.photo} sizes="40px" className="object-cover" /> : review.name.charAt(0)}
      </span>
      <span className="min-w-0 flex-1">
        <strong className="text-ink">{review.name}</strong> · {review.when}
        {review.url && (
          <a href={review.url} target="_blank" rel="noopener noreferrer" className="block font-bold text-glacier-deep">
            Read more on {SITE_NAMES[review.source]}
          </a>
        )}
      </span>
    </figcaption>
  </figure>
);
