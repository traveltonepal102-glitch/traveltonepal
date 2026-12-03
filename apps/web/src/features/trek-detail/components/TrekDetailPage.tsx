import { isFullWidthTrekSection } from "@ttn/config/trekPageSections";
import { Fragment } from "react";

import { trekReviewVideos } from "@ttn/site-data/reviewVideos";

import { JsonLd } from "@/components/shared/JsonLd";
import { photosPublicBaseUrl } from "@/env";
import { getReviewVideoRows } from "@/features/review-videos/services/reviewVideosRepository";
import { reviewsForTrek } from "@/features/reviews/reviewRows";
import { getPublishedReviews } from "@/features/reviews/services/reviewsRepository";
import { WEBSITE_LOCALE } from "@/lib/cacheTags";

import { defaultGroupIndex } from "../pricing";
import { fullWidthGroups, isBandSection } from "../sections";
import { trekBreadcrumbs, trekJsonLd } from "../seo";
import type { TrekDetail } from "../types";
import { BookingCard } from "./booking/BookingCard";
import { BookingSelectionProvider } from "./booking/BookingSelection";
import { TrekGallery } from "./gallery/TrekGallery";
import { MobileBookingBar } from "./MobileBookingBar";
import { trekSectionBlocks } from "./trekSectionBlocks";
import { TrekSectionNav } from "./TrekSectionNav";
import { TrekTitle } from "./TrekTitle";
import { TrekTopBar } from "./TrekTopBar";

/**
 * Trek page (design: Trek.dc.html). The provider shares the chosen group size and start day between
 * the booking card, the pricing section and both request forms. The sections follow the trek's own order
 * (beside the booking card, then the full-width ones); shared sections the trek hides are left out. Below
 * desktop width the booking card sits between the photos and the first section.
 */
export const TrekDetailPage = async ({ trek }: { trek: TrekDetail }) => {
  const [published, videoRows] = await Promise.all([getPublishedReviews(), getReviewVideoRows()]);
  // Hiding the shared "reviews" section hides only the written reviews; the trek's video reviews keep the slot.
  const reviews = trek.hiddenSections.includes("reviews") ? [] : reviewsForTrek(published, trek.slug);
  const videos = trekReviewVideos(videoRows, trek.slug, photosPublicBaseUrl, WEBSITE_LOCALE);
  const blocks = trekSectionBlocks({ trek, reviews, rating: published.rating, videos });
  const mainSections = trek.sectionOrder.filter((section) => !isFullWidthTrekSection(section));

  return (
    <>
      <JsonLd data={trekJsonLd(trek)} />
      <TrekTopBar breadcrumbs={trekBreadcrumbs(trek)} currentSeason={trek.currentSeason} />
      <TrekTitle trek={trek} />
      <TrekSectionNav hasReviews={reviews.length > 0 || videos.length > 0} order={trek.sectionOrder} />

      <BookingSelectionProvider defaultGroupIndex={defaultGroupIndex(trek.groupPrices)} monthRatings={trek.monthRatings}>
        <div className="mx-auto grid max-w-content gap-6 px-4 pt-8 pb-12 md:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-x-8">
          <div className="min-w-0">
            <TrekGallery photos={trek.photos} badges={trek.photoBadges} title={trek.name} />
          </div>
          {/* Desktop: the right column; stretched so the card stays sticky down the page. */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-stretch">
            <BookingCard trek={trek} />
          </div>
          <div className="flex min-w-0 flex-col gap-6">
            {mainSections.map((section) => (
              <Fragment key={section}>{blocks[section]}</Fragment>
            ))}
          </div>
        </div>

        {fullWidthGroups(trek.sectionOrder).map((group) =>
          isBandSection(group[0]) ? (
            <div key={group.join()} className="border-t border-line bg-surface py-12">
              <div className="mx-auto flex max-w-content flex-col gap-10 px-4 md:px-6">
                {group.map((section) => (
                  <Fragment key={section}>{blocks[section]}</Fragment>
                ))}
              </div>
            </div>
          ) : (
            <Fragment key={group.join()}>{blocks[group[0]]}</Fragment>
          ),
        )}
      </BookingSelectionProvider>

      <MobileBookingBar trek={trek} />
    </>
  );
};
