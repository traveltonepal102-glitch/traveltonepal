import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { toHomeRating } from "../homeRows";
import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { ReviewCard } from "./ReviewCard";
import { ReviewCarousel } from "./ReviewCarousel";

const LINK = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

/**
 * The website's reviews (design: Main, "reviews carousel"), word for word as cards in a carousel, in the look picked in
 * admin › Reviews (2026-12-09): Google's (its rating bar under the heading, cards that open themselves on Google) or
 * the website's own (the rating beside the heading, the links to Google under the cards). The rating and the links are
 * the website's own review page's, never another business's: without one, none shows. Hidden while there are none.
 */
export const TrekReviews = async ({ reviews }: { reviews: readonly HomeReview[] }) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const [settings, { googleWriteUrl, googleProfileUrl }] = await Promise.all([getReviewSettings(), getSiteSettings()]);
  const pageWords = TREK_PAGE_WORDS[language];
  const words = pageWords.reviews;
  const googleWords = GOOGLE_REVIEW_WORDS[language];
  const profile = settings.profile;
  // "Write a review" only for the website's own review page: /review opens the review box (else profile) in Site settings.
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? routesOf(language).review : null;
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const copied = <p className="m-0 max-w-none text-center text-[15px] leading-6 text-muted">{words.copied(isAllGoogle)}</p>;

  if (settings.style === "google") {
    const rating = profile?.rating ?? null;
    return (
      <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-6">
        <ReviewCarousel
          heading={
            <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title}>
              {profile && <GoogleRatingBar rating={rating} ratingLabel={rating ? pageWords.top.rating(rating.value) : ""} profileUrl={profile.url} writeHref={writeHref} words={googleWords} />}
            </SectionHeading>
          }
        >
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ReviewCarousel>
        {copied}
      </section>
    );
  }

  const rating = toHomeRating(settings);
  const ratingText = rating ? pageWords.top.rating(rating.rating) : "";
  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-col gap-6">
      <ReviewCarousel
        heading={
          <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title}>
            {rating && (
              <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] leading-6 text-muted">
                <strong className="text-2xl leading-none font-bold text-charcoal">{ratingText}</strong>
                <span role="img" aria-label={pageWords.top.stars(ratingText)} className="flex gap-0.5 text-rhodo">
                  {Array.from({ length: 5 }, (_, star) => (
                    <TrailIcon key={star} name="star" size={17} className="fill-rhodo" />
                  ))}
                </span>
                <span>
                  {words.count(rating.count)}
                  <span className="font-[Arial,sans-serif] font-bold text-google">Google</span>
                </span>
              </p>
            )}
          </SectionHeading>
        }
      >
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </ReviewCarousel>
      {profile ? (
        <p className="m-0 flex max-w-none flex-wrap items-center justify-center gap-x-4.5 text-center text-[15px] leading-6 text-muted">
          {words.copied(isAllGoogle)}
          <a href={profile.url} target="_blank" rel="noopener noreferrer" className={LINK}>
            {words.seeAll}
          </a>
          {writeHref && (
            <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className={LINK}>
              {words.write}
            </a>
          )}
        </p>
      ) : (
        copied
      )}
    </section>
  );
};
