import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { buttonClass } from "@/components/ui/buttonStyles";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { toHomeRating } from "../homeRows";
import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { TRUST_WORDS } from "../words/trustWords";
import { HEADING_ROW, SECTION } from "./contentStyles";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { ReviewCard } from "./ReviewCard";
import { ReviewStars } from "./ReviewStars";

/**
 * The website's reviews (design: Reviews), copied word for word, two across, in the look picked in admin › Reviews
 * (2026-12-09): Google's (its rating bar, then cards that open themselves on Google) or the website's own (the heading
 * and "Read all on Google", the rating, the cards and where to write one). The rating and both links are the website's
 * own review page's, typed in the admin (never one worked out from the reviews shown, nor another business's): without
 * one, neither shows. Hidden while there are no reviews.
 */
export const TrekReviews = async ({ reviews }: { reviews: readonly HomeReview[] }) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const [settings, { googleWriteUrl, googleProfileUrl }] = await Promise.all([getReviewSettings(), getSiteSettings(language)]);
  const words = TRUST_WORDS[language].reviews;
  const googleWords = GOOGLE_REVIEW_WORDS[language];
  const profile = settings.profile;
  // "Write a review" only for the website's own review page: /review opens the review box (else profile) in Site settings.
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? routesOf(language).review : null;
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const heading = (
    <h2 id="reviews-h" className="section-heading">
      {words.title}
    </h2>
  );

  if (settings.style === "google") {
    const rating = profile?.rating ?? null;
    return (
      <section aria-labelledby="reviews-h" id="reviews" className={SECTION}>
        {heading}
        {profile && <GoogleRatingBar rating={rating} ratingLabel={rating ? words.rating(rating.value) : ""} profileUrl={profile.url} writeHref={writeHref} words={googleWords} className="mt-3.5" />}
        <ul className="m-0 mt-3.5 grid list-none gap-3 p-0 sm:grid-cols-2">
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ul>
        <p className="m-0 mt-2.5 text-fine text-muted">{words.copied(isAllGoogle)}</p>
      </section>
    );
  }

  const rating = toHomeRating(settings);
  return (
    <section aria-labelledby="reviews-h" id="reviews" className={SECTION}>
      <div className={HEADING_ROW}>
        {heading}
        {profile && (
          <a href={profile.url} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "small")}>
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
        {writeHref && (
          <>
            {" "}
            <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className="font-bold">
              {words.write}
            </a>
          </>
        )}
      </p>
    </section>
  );
};
