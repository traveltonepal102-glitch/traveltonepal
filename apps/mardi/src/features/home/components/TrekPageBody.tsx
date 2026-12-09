import type { ReactNode } from "react";

import { getTrekReviewVideos } from "@/features/review-videos/services/reviewVideosRepository";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import { bookingPromisesOf } from "../bookingPromises";
import { toHomeRating } from "../homeRows";
import { getReviewSettings } from "../services/reviewSettingsRepository";
import { columnBlocks } from "../trekPageSections";
import type { HomeCompany, HomeReview, HomeTop, HomeTrek, PlacedPhoto } from "../types";
import { BookingCard } from "./BookingCard";
import { BookingProvider } from "./BookingContext";
import { MobileBookingBar } from "./MobileBookingBar";
import { TrekFacts } from "./TrekFacts";
import { TrekSections } from "./TrekSections";
import { TrekTop } from "./TrekTop";

type TrekPageBodyProps = {
  trek: HomeTrek;
  company: HomeCompany;
  reviews: readonly HomeReview[];
  top: HomeTop;
  /** The large photo of the mosaic: the home page's own, or the trek's cover. */
  mainPhoto?: PlacedPhoto;
  /** Above the mosaic on a trek's own page (its breadcrumbs). */
  before?: ReactNode;
  /** As wide as the page after the two columns (similar treks, blogs, why book with us). */
  children: ReactNode;
};

/** The lowest group price per person: the booking card's and the phone bar's "From". */
const lowestPrice = (trek: HomeTrek) => (trek.pricing.prices.length ? Math.min(...trek.pricing.prices.map((price) => price.priceUsd)) : null);

/**
 * A trek at full length, on the home page and on a trek's own page (design: V2Home): the top (breadcrumbs, mosaic,
 * title row), then two columns: the intro line, the facts and the trek's sections in its own order beside the booking
 * card that stays in view (on a phone the card comes first, under the title), then what follows (`children`).
 */
export const TrekPageBody = async ({ trek, company, reviews, top, mainPhoto, before, children }: TrekPageBodyProps) => {
  const language = await currentLanguage();
  const [{ phoneDigits, phoneDisplay }, videos, reviewSettings] = await Promise.all([getSiteSettings(language), getTrekReviewVideos(trek.mainSlug), getReviewSettings()]);
  // A trek that hides "reviews" hides only the Google reviews (and the rating that links to them), never its videos.
  const googleReviews = trek.showsGoogleReviews ? reviews : [];
  // The reviews' slot also holds the trek's video reviews, so it stays while either has something to show.
  const blocks = columnBlocks(trek, { hasReviews: googleReviews.length > 0 || videos.length > 0, hasStory: Boolean(company.storyTeaser) });
  const fromPrice = lowestPrice(trek);

  return (
    <BookingProvider prices={trek.pricing.prices} currency={trek.currency}>
      <TrekTop top={top} trek={trek} rating={googleReviews.length > 0 ? toHomeRating(reviewSettings) : null} mainPhoto={mainPhoto} before={before} />
      <div className="wrap mt-4.5 grid items-start gap-10 min-[1001px]:grid-cols-[minmax(0,1fr)_360px]">
        {/* First in the page's order, so a phone shows it under the title; beside the column from 1001px. */}
        <BookingCard
          trekName={trek.name}
          days={trek.days}
          fromPrice={fromPrice}
          currency={trek.currency}
          language={language}
          promises={bookingPromisesOf(trek.inclusions.included)}
          phone={phoneDigits ? { digits: phoneDigits, display: phoneDisplay } : null}
        />
        <div className="min-w-0 [--text-measure:none] min-[1001px]:col-start-1 min-[1001px]:row-start-1">
          {top.intro && <p className="m-0 text-[17px] leading-[1.65] text-text">{top.intro}</p>}
          {trek.facts.length > 0 && <TrekFacts facts={trek.facts} />}
          <TrekSections blocks={blocks} trek={trek} company={company} reviews={googleReviews} />
        </div>
      </div>
      {children}
      {fromPrice !== null && <MobileBookingBar fromPrice={fromPrice} currency={trek.currency} language={language} />}
    </BookingProvider>
  );
};
