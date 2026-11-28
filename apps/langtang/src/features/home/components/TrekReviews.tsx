import { ghostButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { ROUTES } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { ReviewCard } from "./ReviewCard";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * "What trekkers say on Google" (design: Home, reviews): the overall rating typed from Google (only when it is) and
 * "Read all on Google", the reviews word for word two by two, and the way to leave one. Hidden while there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const { googleWriteUrl, googleProfileUrl } = await getSiteSettings();
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <TripHeading id="reviews-h" eyebrow="Reviews" title={isAllGoogle ? "What trekkers say on Google" : "What our trekkers say"} />
          {rating && (
            <p className="flex flex-wrap items-center gap-3">
              <span className="font-display text-[34px] leading-none font-extrabold">{rating.rating.toFixed(1)}</span>
              <span aria-hidden="true" className="inline-flex gap-0.5 text-panda">
                {Array.from({ length: Math.round(rating.rating) }, (_, star) => (
                  <TrailIcon key={star} name="star" size={20} className="fill-panda" />
                ))}
              </span>
              <span className="text-sm text-muted">from {rating.count} reviews on Google</span>
            </p>
          )}
          <p className="text-sm text-muted">Copied word for word from {isAllGoogle ? "our Google profile" : "the review sites"}.</p>
        </div>
        {googleProfileUrl && (
          <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className={`${ghostButton} min-h-10.5!`}>
            Read all on Google
          </a>
        )}
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
      {(googleWriteUrl || googleProfileUrl) && (
        <p className="text-sm text-muted">
          Trekked with us?{" "}
          <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer">
            Leave a review on Google
          </a>{" "}
          — it helps the next trekker and the families we work with.
        </p>
      )}
    </section>
  );
};
