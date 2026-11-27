import { SectionHeading } from "@/components/shared/SectionHeading";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { ReviewCard } from "./ReviewCard";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * "What our trekkers say" (design: Home, reviews): the overall rating typed from Google (only when it is), the reviews
 * word for word, and where they come from. Hidden while there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const { googleWriteUrl, googleProfileUrl } = await getSiteSettings();
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <SectionHeading id="reviews-h" eyebrow={isAllGoogle ? "Google reviews" : "Reviews"} title="What our trekkers say" />
        <div className="flex flex-col items-start gap-2.5 sm:items-end sm:text-right">
          {rating && (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-solid border-line bg-snow px-4 py-2 font-bold">
              <span className="font-display text-xl">{rating.rating.toFixed(1)}</span>· {rating.count} reviews on Google
            </p>
          )}
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted sm:justify-end">
            <span>Copied word for word from {isAllGoogle ? "our Google profile" : "the review sites"}.</span>
            {googleProfileUrl && (
              <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-glacier-deep">
                See all on Google
              </a>
            )}
            {(googleWriteUrl || googleProfileUrl) && (
              <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className="font-bold text-glacier-deep">
                Write a review
              </a>
            )}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
};
