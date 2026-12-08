import { INTL_LOCALES } from "@ttn/config/siteLanguage";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeRating, HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { GoogleRatingBar } from "./GoogleRatingBar";
import { ReviewCard } from "./ReviewCard";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * "What trekkers say on Google": Google's rating bar (the rating typed from Google, "See all reviews on Google",
 * "Write a review"), then the reviews word for word two by two in Google's look, each opening itself on Google. Hidden
 * while there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const [{ googleWriteUrl, googleProfileUrl }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = CARD_WORDS[language].reviews;
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const ratingLabel = rating ? rating.rating.toLocaleString(INTL_LOCALES[language], { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "";

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-5">
      <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title} />
      <GoogleRatingBar rating={rating} ratingLabel={ratingLabel} profileUrl={googleProfileUrl} canWrite={Boolean(googleWriteUrl || googleProfileUrl)} words={words} />
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
      <p className="text-sm text-muted">{words.copied(isAllGoogle)}</p>
    </section>
  );
};
