import { buttonClass } from "@/components/ui/buttonStyles";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeRating, HomeReview } from "../types";
import { TRUST_WORDS } from "../words/trustWords";
import { HEADING_ROW, SECTION } from "./contentStyles";
import { ReviewCard } from "./ReviewCard";
import { ReviewStars } from "./ReviewStars";

type TrekReviewsProps = { reviews: readonly HomeReview[]; rating: HomeRating | null };

/**
 * The website's reviews (design: Reviews), copied word for word: the heading and "Read all on Google", the Google rating
 * typed in the admin (never one worked out from the reviews shown), the reviews two across, and where to write one.
 * Hidden while there are none.
 */
export const TrekReviews = async ({ reviews, rating }: TrekReviewsProps) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const words = TRUST_WORDS[language].reviews;
  const { googleWriteUrl, googleProfileUrl } = await getSiteSettings(language);
  const profileUrl = googleProfileUrl || rating?.profileUrl;
  const isAllGoogle = reviews.every((review) => review.source === "google");

  return (
    <section aria-labelledby="reviews-h" id="reviews" className={SECTION}>
      <div className={HEADING_ROW}>
        <h2 id="reviews-h" className="section-heading">
          {words.title}
        </h2>
        {profileUrl && (
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "small")}>
            {words.readAll}
          </a>
        )}
      </div>
      {rating && (
        <p className="m-0 mt-2 flex flex-wrap items-center gap-x-2 text-small text-muted">
          <ReviewStars rating={rating.rating} />
          <strong className="font-bold text-night">{words.rating(rating.rating)}</strong>
          <span>{words.count(rating.count)}</span>
        </p>
      )}
      <ul className="m-0 mt-3.5 grid list-none gap-3 p-0 sm:grid-cols-2">
        {reviews.map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
      <p className="m-0 mt-2.5 text-fine text-muted">
        {words.copied(isAllGoogle)}
        {googleWriteUrl && (
          <>
            {" "}
            <a href={routesOf(language).review} target="_blank" rel="nofollow noopener noreferrer" className="font-bold">
              {words.write}
            </a>
          </>
        )}
      </p>
    </section>
  );
};
