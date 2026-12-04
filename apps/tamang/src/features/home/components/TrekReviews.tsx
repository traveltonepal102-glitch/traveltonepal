import { INTL_LOCALES } from "@ttn/config/siteLanguage";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { ReviewCard } from "./ReviewCard";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { LINE_BUTTON } from "./tripStyles";

/** Three across (design); two across for two or four, so no row is left with one card. */
const columnsOf = (count: number) => (count === 2 || count === 4 ? "grid-cols-2" : "grid-cols-3");

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * "What our guests say" (design: Main, reviews card): "All reviews on Google" beside the heading, the overall rating
 * typed from Google (only when it is), the reviews word for word three by three, and the way to leave one. Hidden while
 * there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const [{ googleWriteUrl, googleProfileUrl }, language] = await Promise.all([getSiteSettings(), currentLanguage()]);
  const words = CARD_WORDS[language].reviews;
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const allReviews = googleProfileUrl && (
    <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className={LINE_BUTTON}>
      {words.readAll}
    </a>
  );

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-4">
      <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title} action={allReviews || undefined}>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {rating && (
            <>
              <strong className="font-display text-[22px] leading-none font-semibold text-ink">
                {rating.rating.toLocaleString(INTL_LOCALES[language], { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
              </strong>
              <span aria-hidden="true" className="tracking-[3px] text-rust">
                {"★".repeat(Math.round(rating.rating))}
              </span>
              <span>{words.count(rating.count)}.</span>
            </>
          )}
          <span>{words.copied(isAllGoogle)}</span>
        </p>
      </TripHeading>
      <ul className={`m-0 grid list-none gap-4 p-0 max-[799px]:grid-cols-1 ${columnsOf(reviews.length)}`}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ul>
      {(googleWriteUrl || googleProfileUrl) && (
        <p className="text-sm text-muted">
          {words.trekked}{" "}
          {/* "/review" is the same address in every language. */}
          <a href={ROUTES.review} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold">
            {words.leave}
          </a>
          . {words.helps}
        </p>
      )}
    </section>
  );
};
