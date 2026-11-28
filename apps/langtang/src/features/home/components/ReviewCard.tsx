import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeReview } from "../types";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review (design: Home, a review card on a fur hairline): the reviewer's photo (else their initial), name, stars and
 * when; the words as they were written, folded after four lines; where it was written, linking to the original.
 */
export const ReviewCard = ({ review }: { review: HomeReview }) => (
  <li className="flex flex-col gap-2.5 rounded-[10px] border border-solid border-fur p-4">
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="relative inline-flex size-13 flex-none items-center justify-center overflow-hidden rounded-full bg-fur text-base font-bold text-mahogany">
        {review.photo ? <SiteImage image={review.photo} sizes="52px" className="object-cover" /> : review.name.charAt(0)}
      </span>
      <div>
        <p className="text-[15px] leading-[1.2] font-bold">{review.name}</p>
        <p className="mt-0.75 text-[13px] text-panda">
          <span role="img" aria-label={`${review.rating} out of 5 stars`} className="inline-flex gap-0.5 align-[-2px]">
            {Array.from({ length: review.rating }, (_, star) => (
              <TrailIcon key={star} name="star" size={13} className="fill-panda" />
            ))}
          </span>{" "}
          <span className="text-xs text-muted">{review.when}</span>
        </p>
      </div>
    </div>
    <ClampedText lines={4} className="text-sm leading-[1.6] text-muted">
      <blockquote className="m-0">“{review.text}”</blockquote>
    </ClampedText>
    {review.url ? (
      <a href={review.url} target="_blank" rel="noopener noreferrer" className="mt-auto flex justify-between text-xs font-medium text-glacier-deep no-underline">
        <span>{SITE_NAMES[review.source]} review</span>
        <span className="font-bold text-muted">{review.source === "google" ? "G" : "T"}</span>
      </a>
    ) : (
      <p className="mt-auto text-xs font-medium text-glacier-deep">{SITE_NAMES[review.source]} review</p>
    )}
  </li>
);
