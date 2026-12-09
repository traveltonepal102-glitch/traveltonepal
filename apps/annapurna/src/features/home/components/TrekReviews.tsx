import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatDecimal } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { ReviewCard } from "./ReviewCard";

/**
 * The reviews word for word (in their own language), in the look picked in admin › Reviews (2026-12-09): Google's (its
 * rating bar, then cards that open themselves on Google) or the website's own. The rating and "See all" are the
 * website's own review page's, never another business's; "Write a review" goes through /review (Site settings). Hidden
 * while there are none.
 */
export const TrekReviews = async ({ reviews }: { reviews: readonly HomeReview[] }) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const [settings, { googleWriteUrl, googleProfileUrl }] = await Promise.all([getReviewSettings(), getSiteSettings(language)]);
  const words = TREK_PAGE_WORDS[language].reviews;
  const googleWords = GOOGLE_REVIEW_WORDS[language];
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const profile = settings.profile;
  const rating = profile?.rating ?? null;
  // "Write a review" only for the website's own review page: its review box is the one in Site settings.
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? routesOf(language).review : null;
  const heading = <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title} />;

  if (settings.style === "google") {
    return (
      <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-5">
        {heading}
        {profile && <GoogleRatingBar rating={rating} ratingLabel={rating ? formatDecimal(rating.value, language) : ""} profileUrl={profile.url} writeHref={writeHref} words={googleWords} />}
        {/* Wider than the own cards' columns: Google's card keeps its stars and "when" on one line. */}
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4 p-0">
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ul>
        <p className="text-[15px] leading-5.5 text-muted">{words.copied(isAllGoogle)}</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        {heading}
        {rating && (
          <span className="inline-flex items-center gap-2.5 rounded-full border border-solid border-line px-4 py-2 font-semibold text-ink">
            <span className="font-[Arial,sans-serif] font-bold text-[#4285f4]">G</span>
            {formatDecimal(rating.value, language)} · {words.count(rating.count)}
          </span>
        )}
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} words={words} reviewOf={googleWords.reviewOf} />
        ))}
      </div>
      <p className="text-[15px] leading-5.5 text-muted">
        {words.copied(isAllGoogle)}{" "}
        {profile && (
          <a href={profile.url} rel="noopener noreferrer" className="underline">
            {words.seeAll}
          </a>
        )}
        {profile && writeHref && " · "}
        {writeHref && (
          <a href={writeHref} rel="nofollow" className="underline">
            {words.write}
          </a>
        )}
      </p>
    </section>
  );
};
