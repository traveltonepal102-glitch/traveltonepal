import { INTL_LOCALES } from "@ttn/config/siteLanguage";
import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { ghostButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { SECTION_IDS } from "./sectionIds";
import { SiteReviewCard } from "./SiteReviewCard";
import { TripHeading } from "./TripHeading";

/**
 * "What trekkers say on Google": the reviews word for word, two by two, in the look picked in admin › Reviews
 * (2026-12-09): Google's (its rating bar, then cards that open themselves on Google) or the website's own (the rating
 * and "See all reviews on Google" beside the heading). The rating is the website's own review page's, typed from
 * Google; "Write a review" goes through /review (Site settings). Hidden while there are none.
 */
export const TrekReviews = async ({ reviews }: { reviews: readonly HomeReview[] }) => {
  if (reviews.length === 0) return null;
  const [settings, { googleWriteUrl, googleProfileUrl }, language] = await Promise.all([getReviewSettings(), getSiteSettings(), currentLanguage()]);
  const words = CARD_WORDS[language].reviews;
  const googleWords = GOOGLE_REVIEW_WORDS[language];
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const profile = settings.profile;
  const rating = profile?.rating ?? null;
  const ratingLabel = rating ? rating.value.toLocaleString(INTL_LOCALES[language], { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : "";
  // "Write a review" only for the website's own review page: its review box is the one in Site settings.
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? ROUTES.review : null;
  const heading = <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title} />;

  if (settings.style === "google") {
    return (
      <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-5">
        {heading}
        {profile && <GoogleRatingBar rating={rating} ratingLabel={ratingLabel} profileUrl={profile.url} writeHref={writeHref} words={googleWords} />}
        <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ul>
        <p className="text-sm text-muted">{words.copied(isAllGoogle)}</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2.5">
          {heading}
          {rating && (
            <p className="flex flex-wrap items-center gap-3">
              <span className="font-display text-[34px] leading-none font-extrabold">{ratingLabel}</span>
              <span role="img" aria-label={googleWords.ratingLabel(ratingLabel, rating.count)} className="inline-flex gap-0.5 text-panda">
                {Array.from({ length: Math.round(rating.value) }, (_, star) => (
                  <TrailIcon key={star} name="star" size={20} className="fill-panda" />
                ))}
              </span>
              <span aria-hidden="true" className="text-sm text-muted">
                {googleWords.count(rating.count)}
              </span>
            </p>
          )}
          <p className="text-sm text-muted">{words.copied(isAllGoogle)}</p>
        </div>
        {profile && (
          <div className="flex flex-wrap gap-2.5">
            <a href={profile.url} target="_blank" rel="noopener noreferrer" className={`${ghostButton} min-h-10.5!`}>
              {googleWords.readAll}
            </a>
            {writeHref && (
              <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className={`${ghostButton} min-h-10.5!`}>
                {googleWords.write}
              </a>
            )}
          </div>
        )}
      </div>
      <ul className="m-0 grid list-none grid-cols-2 gap-3.5 p-0 max-[799px]:grid-cols-1">
        {reviews.map((review) => (
          <SiteReviewCard key={review.id} review={review} words={googleWords} />
        ))}
      </ul>
    </section>
  );
};
