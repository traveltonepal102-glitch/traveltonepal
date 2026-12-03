import { SectionHeading } from "@/components/shared/SectionHeading";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatDecimal } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { ReviewCard } from "./ReviewCard";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/** The website's reviews (word for word, in their own language) and the rating typed from Google. Hidden while there are none. */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const { googleWriteUrl, googleProfileUrl } = await getSiteSettings(language);
  const words = TREK_PAGE_WORDS[language].reviews;
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title} />
        {rating && (
          <span className="inline-flex items-center gap-2.5 rounded-full border border-solid border-line px-4 py-2 font-semibold text-ink">
            <span className="font-[Arial,sans-serif] font-bold text-[#4285f4]">G</span>
            {formatDecimal(rating.rating, language)} · {words.count(rating.count)}
          </span>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} words={words} />
        ))}
      </div>
      <p className="text-[15px] leading-5.5 text-muted">
        {words.copied(isAllGoogle)}{" "}
        {googleProfileUrl && (
          <a href={googleProfileUrl} rel="noopener noreferrer" className="underline">
            {words.seeAll}
          </a>
        )}
        {googleProfileUrl && " · "}
        {(googleWriteUrl || googleProfileUrl) && (
          <a href={routesOf(language).review} rel="nofollow" className="underline">
            {words.write}
          </a>
        )}
      </p>
    </section>
  );
};
