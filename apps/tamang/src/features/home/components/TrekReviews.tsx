import { INTL_LOCALES } from "@ttn/config/siteLanguage";
import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { CARD_WORDS } from "../words/cardWords";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { ReviewCard } from "./ReviewCard";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { LINE_BUTTON } from "./tripStyles";

/** Three across (design); two across for two or four, so no row is left with one card. */
const columnsOf = (count: number) => (count === 2 || count === 4 ? "grid-cols-2" : "grid-cols-3");

/**
 * "What our guests say": the reviews word for word, three by three, in the look picked in admin › Reviews (2026-12-09):
 * Google's (its rating bar, then cards that open themselves on Google) or the website's own (design: Main, reviews card:
 * "All reviews on Google" beside the heading, the rating under it, the way to leave one at the foot). The rating and
 * links are the website's own review page's (none without one); "Write a review" goes through /review (Site
 * settings). Hidden while there are none.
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
  // "Write a review" only for the website's own review page: its review box is the one in Site settings ("/review" is the same address in every language).
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? ROUTES.review : null;
  const grid = `m-0 grid list-none gap-4 p-0 max-[799px]:grid-cols-1 ${columnsOf(reviews.length)}`;

  if (settings.style === "google") {
    return (
      <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-4">
        <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title}>
          <p className="mt-2.5 text-sm text-muted">{words.copied(isAllGoogle)}</p>
        </TripHeading>
        {profile && <GoogleRatingBar rating={rating} ratingLabel={ratingLabel} profileUrl={profile.url} writeHref={writeHref} words={googleWords} />}
        <ul className={grid}>
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ul>
      </section>
    );
  }

  const allReviews = profile && (
    <a href={profile.url} target="_blank" rel="noopener noreferrer" className={LINE_BUTTON}>
      {words.readAll}
    </a>
  );

  return (
    <section aria-labelledby="reviews-h" id={SECTION_IDS.reviews} className="card flex flex-col gap-4">
      <TripHeading id="reviews-h" eyebrow={words.eyebrow} title={isAllGoogle ? words.titleGoogle : words.title} action={allReviews || undefined}>
        <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
          {rating && (
            <>
              <strong className="font-display text-[22px] leading-none font-semibold text-ink">{ratingLabel}</strong>
              <span aria-hidden="true" className="tracking-[3px] text-rust">
                {"★".repeat(Math.round(rating.value))}
              </span>
              <span>{words.count(rating.count)}.</span>
            </>
          )}
          <span>{words.copied(isAllGoogle)}</span>
        </p>
      </TripHeading>
      <ul className={grid}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} words={googleWords} />
        ))}
      </ul>
      {writeHref && (
        <p className="text-sm text-muted">
          {words.trekked}{" "}
          <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold">
            {words.leave}
          </a>
          . {words.helps}
        </p>
      )}
    </section>
  );
};
