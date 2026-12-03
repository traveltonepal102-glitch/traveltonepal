import { ClampedText } from "@/components/shared/ClampedText";
import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { ReviewPhotos } from "./ReviewPhotos";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review (design: Home, a review card on a fur hairline): the photos the reviewer posted with it across the top;
 * their photo (else their initial), name, stars and when; the words as they were written, folded after four lines; and
 * "Read on Google", the review itself on Google (its link from the admin, in a new tab).
 */
export const ReviewCard = async ({ review }: { review: HomeReview }) => {
  const words = (await localWords(CARD_WORDS)).review;
  return (
    <li className="flex flex-col overflow-hidden rounded-[10px] border border-solid border-fur">
      <ReviewPhotos photos={review.photos} reviewerName={review.name} />
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="relative inline-flex size-13 flex-none items-center justify-center overflow-hidden rounded-full bg-fur text-base font-bold text-mahogany">
            {review.photo ? <SiteImage image={review.photo} sizes="52px" className="object-cover" /> : review.name.charAt(0)}
          </span>
          <div>
            <p className="text-[15px] leading-[1.2] font-bold">{review.name}</p>
            <p className="mt-0.75 text-[13px] text-panda">
              <span role="img" aria-label={words.stars(review.rating)} className="inline-flex gap-0.5 align-[-2px]">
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
      </div>
    </li>
  );
};
