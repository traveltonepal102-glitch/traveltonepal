import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import { GOOGLE_REVIEW_WORDS } from "@ttn/ui/lib/googleReviewWords";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { formatDecimal } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { ROUTES } from "@/lib/routes";

import { getReviewSettings } from "../services/reviewSettingsRepository";
import type { HomeReview } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { GoogleStyleReviewCard } from "./GoogleStyleReviewCard";
import { ReviewCard } from "./ReviewCard";

const SITE_NAMES = { google: "Google", tripadvisor: "Tripadvisor" } as const;

const GRID = "grid min-w-0 flex-[2.4_1_640px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4";
/** Google's cards put the stars and the date beside the photo: two wider columns, so the date stays on one line. */
const GOOGLE_GRID = "m-0 grid min-w-0 flex-[2.4_1_640px] list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4 p-0";

/**
 * The website's reviews (design: Reviews), word for word, in the look picked in admin › Reviews (2026-12-09): the
 * website's own (the rating, "See all on Google" and "Write a review" on the left, the cards beside them) or Google's
 * (its rating bar on the left, its cards beside it). The rating and the links are the website's own review page's,
 * never another business's: without one, none show. Hidden while there are no reviews.
 */
export const TrekReviews = async ({ reviews }: { reviews: readonly HomeReview[] }) => {
  if (reviews.length === 0) return null;
  const language = await currentLanguage();
  const [settings, { googleWriteUrl, googleProfileUrl }] = await Promise.all([getReviewSettings(), getSiteSettings(language)]);
  const pageWords = TREK_PAGE_WORDS[language];
  const words = pageWords.reviews;
  const googleWords = GOOGLE_REVIEW_WORDS[language];
  const isAllGoogle = reviews.every((review) => review.source === "google");
  const profile = settings.profile;
  const rating = profile?.rating ?? null;
  const ratingText = rating ? formatDecimal(rating.value, language) : "";
  // "Write a review" only for the website's own review page: /review opens the review box from Site settings.
  const writeHref = profile && (googleWriteUrl || googleProfileUrl) ? ROUTES.review : null;
  const heading = <SectionHeading id="reviews-h" eyebrow={words.eyebrow(isAllGoogle)} title={words.title} />;
  const copied = <p className="m-0 text-[15px] leading-6 text-muted">{words.copied(isAllGoogle)}</p>;

  if (settings.style === "google") {
    return (
      <section aria-labelledby="reviews-h" id="reviews" className="flex flex-wrap gap-12">
        <div className="flex flex-[1_1_300px] flex-col gap-5">
          {heading}
          {profile && <GoogleRatingBar rating={rating} ratingLabel={ratingText} profileUrl={profile.url} writeHref={writeHref} words={googleWords} />}
          {copied}
        </div>
        <ul className={GOOGLE_GRID}>
          {reviews.map((review) => (
            <GoogleStyleReviewCard key={review.id} review={review} words={googleWords} />
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section aria-labelledby="reviews-h" id="reviews" className="flex flex-wrap gap-12">
      <div className="flex flex-[1_1_300px] flex-col gap-5">
        {heading}
        {profile && rating && (
          <p className="m-0 flex items-center gap-4">
            <strong className="text-[64px] leading-none font-semibold text-ink">{ratingText}</strong>
            <span className="leading-6">
              <span role="img" aria-label={pageWords.top.stars(ratingText)} className="flex gap-0.5 text-glacier">
                {Array.from({ length: 5 }, (_, star) => (
                  <TrailIcon key={star} name="star" size={18} className="fill-glacier" />
                ))}
              </span>
              <span className="text-[15px] text-muted">
                {words.countOn(rating.count)}
                <strong className="font-[Arial,sans-serif] text-google">{SITE_NAMES[profile.source]}</strong>
              </span>
            </span>
          </p>
        )}
        {copied}
        {profile && (
          <div className="actions">
            <a href={profile.url} target="_blank" rel="noopener noreferrer" className={quietButton}>
              {words.seeAll}
            </a>
            {writeHref && (
              <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center px-2 text-[15px] font-semibold">
                {words.write}
              </a>
            )}
          </div>
        )}
      </div>
      <div className={GRID}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} words={googleWords} />
        ))}
      </div>
    </section>
  );
};
