import { SectionHeading } from "@/components/shared/SectionHeading";
import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatDecimal } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { ReviewCard } from "./ReviewCard";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/** The website's reviews (design: Reviews): the rating typed from Google on the left, the reviews word for word beside it. Hidden while there are none. */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const { googleWriteUrl, googleProfileUrl } = await getSiteSettings(language);
  const words = TREK_PAGE_WORDS[language].reviews;
  const rated = rating && formatDecimal(rating.rating, language);
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-wrap gap-12">
      <div className="flex flex-[1_1_300px] flex-col gap-5">
        <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title} />
        {rating && rated && (
          <p className="m-0 flex items-center gap-4">
            <strong className="text-[64px] leading-none font-semibold text-ink">{rated}</strong>
            <span className="leading-6">
              <span role="img" aria-label={TREK_PAGE_WORDS[language].top.stars(rated)} className="flex gap-0.5 text-glacier">
                {Array.from({ length: 5 }, (_, star) => (
                  <TrailIcon key={star} name="star" size={18} className="fill-glacier" />
                ))}
              </span>
              <span className="text-[15px] text-muted">
                {words.countOn(rating.count)}
                <strong className="font-[Arial,sans-serif] text-google">Google</strong>
              </span>
            </span>
          </p>
        )}
        <p className="m-0 text-[15px] leading-6 text-muted">{words.copied(isAllGoogle)}</p>
        <div className="actions">
          {googleProfileUrl && (
            <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className={quietButton}>
              {words.seeAll}
            </a>
          )}
          {(googleWriteUrl || googleProfileUrl) && (
            <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center px-2 text-[15px] font-semibold">
              {words.write}
            </a>
          )}
        </div>
      </div>
      <div className="grid min-w-0 flex-[2.4_1_640px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
};
