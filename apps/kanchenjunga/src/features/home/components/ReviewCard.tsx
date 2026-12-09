import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

/**
 * One review from Google or Tripadvisor, word for word (design: a carousel card): whose review it is when it is another
 * business's, the words folded after four lines, and the link to the original.
 */
export const ReviewCard = async ({ review }: { review: HomeReview }) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].review;
  const site = SITE_NAMES[review.source];
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-solid border-line bg-white p-5.5 shadow-card max-sm:p-4.5">
      <div className="flex items-center gap-3.5">
        <span aria-hidden="true" className="relative inline-flex size-12 flex-none items-center justify-center overflow-hidden rounded-full bg-rhodo-tint font-bold text-rhodo-deep">
          {review.photo ? <SiteImage image={review.photo} sizes="48px" className="object-cover" /> : review.name.charAt(0)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] leading-5.5 font-bold text-charcoal">{review.name}</span>
          <span className="block text-sm leading-5 text-muted">{review.when}</span>
          {review.business && <span className="block truncate text-[13px] leading-5 text-muted">{GOOGLE_REVIEW_WORDS[language].reviewOf(review.business)}</span>}
        </span>
        {review.source === "google" ? (
          <span role="img" aria-label={site} className="flex-none font-[Arial,sans-serif] text-xl font-bold text-google">
            G
          </span>
        ) : (
          <span className="flex-none text-sm font-semibold text-muted">{site}</span>
        )}
      </div>
      <p role="img" aria-label={words.stars(review.rating)} className="m-0 flex gap-0.5 text-rhodo">
        {Array.from({ length: review.rating }, (_, star) => (
          <TrailIcon key={star} name="star" size={17} className="fill-rhodo" />
        ))}
      </p>
      <ClampedText lines={4} className="text-base leading-6.5 text-text">
        <p className="m-0 whitespace-pre-line">{review.text}</p>
      </ClampedText>
      {review.url && (
        <a href={review.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center self-start text-sm font-semibold text-muted underline underline-offset-4 hover:text-rhodo">
          {words.readOn(site)}
        </a>
      )}
    </article>
  );
};
