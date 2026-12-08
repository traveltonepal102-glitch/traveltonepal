import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeRating, HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { ReviewCard } from "./ReviewCard";
import { ReviewCarousel } from "./ReviewCarousel";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * The website's reviews (design: Main, "reviews carousel"): the heading with the Google rating typed in the admin, the
 * reviews word for word as cards in a carousel, and the links to Google under them. Hidden while there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const [{ googleWriteUrl, googleProfileUrl }, routes, pageWords] = await Promise.all([getSiteSettings(), localRoutes(), localWords(TREK_PAGE_WORDS)]);
  const words = pageWords.reviews;
  const ratingText = rating ? pageWords.top.rating(rating.rating) : "";
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-6">
      <ReviewCarousel
        heading={
          <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title}>
            {rating && (
              <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] leading-6 text-muted">
                <strong className="text-2xl leading-none font-bold text-charcoal">{ratingText}</strong>
                <span role="img" aria-label={pageWords.top.stars(ratingText)} className="flex gap-0.5 text-rhodo">
                  {Array.from({ length: 5 }, (_, star) => (
                    <TrailIcon key={star} name="star" size={17} className="fill-rhodo" />
                  ))}
                </span>
                <span>
                  {words.count(rating.count)}
                  <span className="font-[Arial,sans-serif] font-bold text-google">Google</span>
                </span>
              </p>
            )}
          </SectionHeading>
        }
      >
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ReviewCarousel>
      <p className="m-0 flex max-w-none flex-wrap items-center justify-center gap-x-4.5 text-center text-[15px] leading-6 text-muted">
        {words.copied(isAllGoogle)}
        {googleProfileUrl && (
          <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {words.seeAll}
          </a>
        )}
        {(googleWriteUrl || googleProfileUrl) && (
          <a href={routes.review} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {words.write}
          </a>
        )}
      </p>
    </section>
  );
};
