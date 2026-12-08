import { ClampedText } from "@/components/shared/ClampedText";
import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { GoogleStars } from "./GoogleStars";
import { ReviewerAvatar } from "./ReviewerAvatar";
import { ReviewPhotos } from "./ReviewPhotos";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review laid out the way Google shows it (decided 2026-12-08): the reviewer's photo (else their initial), name,
 * stars and when, the review site's mark; the words as they were written, folded after four lines; the photos they
 * posted as a row of thumbnails. The whole card opens the review itself on Google (its link from the admin, in a new
 * tab): the name's link covers the card (`z-1`, above the text, whose fade is a layer of its own), and only "More" and
 * the photos sit above it (`z-2`).
 */
export const ReviewCard = async ({ review }: { review: HomeReview }) => {
  const words = (await localWords(CARD_WORDS)).review;
  const site = SITE_NAMES[review.source];

  return (
    <li className="group/review relative flex flex-col gap-2.5 rounded-[10px] border border-solid border-google-line bg-snow p-4 text-google-ink transition-shadow hover:shadow-card motion-reduce:transition-none">
      <div className="flex items-start gap-3">
        <ReviewerAvatar name={review.name} photo={review.photo} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] leading-[1.3] font-semibold">
            <a
              href={review.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={words.readOnLabel(review.name, site)}
              className="text-inherit no-underline group-hover/review:underline after:absolute after:inset-0 after:z-1 after:rounded-[10px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-focus"
            >
              {review.name}
            </a>
          </p>
          <p className="mt-1 flex items-center gap-2 text-[13px] text-google-grey">
            <GoogleStars rating={review.rating} label={words.stars(review.rating)} />
            <span>{review.when}</span>
          </p>
        </div>
        {review.source === "google" ? <GoogleLogo size={22} className="flex-none" /> : <span className="flex-none text-xs font-semibold text-google-grey">{site}</span>}
      </div>
      <ClampedText lines={4} className="text-sm leading-[1.6]" buttonClassName="relative z-2 min-h-8! text-sm! text-google-blue hover:text-google-blue-deep">
        <blockquote cite={review.url} className="m-0">
          {review.text}
        </blockquote>
      </ClampedText>
      <ReviewPhotos photos={review.photos} reviewerName={review.name} />
      {/* The card is the link (the name's, above); this says where it goes. */}
      <p aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[13px] font-semibold text-google-blue group-hover/review:underline">
        {words.readOn(site)}
        <TrailIcon name="external" size={14} />
      </p>
    </li>
  );
};
