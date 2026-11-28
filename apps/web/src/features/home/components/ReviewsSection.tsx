import { Icon } from "@ttn/ui/icon";

import { GoogleReviewLinks } from "@/features/reviews/components/GoogleReviewLinks";
import { RatingBadge } from "@/features/reviews/components/RatingBadge";
import { ReviewCarousel } from "@/features/reviews/components/ReviewCarousel";
import { ratingBadgeFor } from "@/features/reviews/ratingBadge";
import { getPublishedReviews } from "@/features/reviews/services/reviewsRepository";
import { HOME_SECTION_IDS } from "@/lib/navigation";

/** The home page carousel shows the newest ones; all of them are on Google. */
const HOME_REVIEW_COUNT = 12;

/**
 * "Trekkers tell it best" (design: Main.dc.html): the reviews the admin chose, in a carousel laid out like Google's,
 * with the Google rating. Shows real reviews only: with none yet the section is left out.
 */
export const ReviewsSection = async () => {
  const published = await getPublishedReviews();
  const reviews = published.reviews.slice(0, HOME_REVIEW_COUNT);
  if (reviews.length === 0) return null;

  const rating = published.rating && ratingBadgeFor(published.rating);

  return (
    <section id={HOME_SECTION_IDS.reviews} aria-labelledby="reviews-title" className="bg-brand-tint py-16 md:py-24">
      <div className="mx-auto flex max-w-content flex-col gap-8 px-4 md:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4.5">
          <div className="flex flex-col gap-2.5">
            <p className="inline-flex items-center gap-2 text-eyebrow text-brand uppercase">
              <Icon name="groups" size={18} />
              From the trail
            </p>
            <h2 id="reviews-title" className="text-h2 tracking-tight md:text-h1">
              Trekkers tell it best
            </h2>
          </div>
          {rating && <RatingBadge {...rating} />}
        </div>

        <ReviewCarousel reviews={reviews} label="Reviews from trekkers" />
        <GoogleReviewLinks />
      </div>
    </section>
  );
};
