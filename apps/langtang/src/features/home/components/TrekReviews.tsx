import { INTL_LOCALES } from "@ttn/config/siteLanguage";

import { ghostButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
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
  const [{ googleWriteUrl, googleProfileUrl }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = CARD_WORDS[language].reviews;
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title} />
          {rating && (
            <p className="flex flex-wrap items-center gap-3">
              <span className="font-display text-[34px] leading-none font-extrabold">{rating.rating.toLocaleString(INTL_LOCALES[language], { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span>
              <span aria-hidden="true" className="inline-flex gap-0.5 text-panda">
                {Array.from({ length: Math.round(rating.rating) }, (_, star) => (
                  <TrailIcon key={star} name="star" size={20} className="fill-panda" />
                ))}
              </span>
              <span className="text-sm text-muted">{words.count(rating.count)}</span>
            </p>
          )}
          <p className="text-sm text-muted">{words.copied(isAllGoogle)}</p>
        </div>
        {googleProfileUrl && (
          <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className={`${ghostButton} min-h-10.5!`}>
            {words.readAll}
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
          {words.trekked}{" "}
          {/* "/review" is the same address in every language. */}
          <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer">
            {words.leave}
          </a>{" "}
          {words.helps}
        </p>
      )}
    </section>
  );
};
