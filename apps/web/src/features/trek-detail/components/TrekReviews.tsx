import { GoogleLogo } from "@/components/ui/GoogleLogo";
import { GoogleReviewLinks } from "@/features/reviews/components/GoogleReviewLinks";
import { OwnRatingBar } from "@/features/reviews/components/OwnRatingBar";
import { ReviewCarousel } from "@/features/reviews/components/ReviewCarousel";
import { ownReviewLinks } from "@/features/reviews/reviewLinks";
import { toRatingSummary } from "@/features/reviews/reviewRows";
import { getReviewSettings } from "@/features/reviews/services/reviewSettingsRepository";
import type { Review } from "@/features/reviews/types";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";

import { SectionHeading } from "./SectionHeading";

type TrekReviewsProps = {
  reviews: readonly Review[];
  /** The section's anchor (see reviewSlotAnchors). */
  id: string;
};

/**
 * "From real trekkers": published reviews of this trek, in the look picked in admin › Reviews: Google's (its rating
 * bar over the cards) or the website's own (the rating beside the heading). The rating and links are the website's
 * own review page's. The page leaves it out when there are none.
 */
export const TrekReviews = async ({ reviews, id }: TrekReviewsProps) => {
  const [settings, { googleReviews }] = await Promise.all([getReviewSettings(), getSiteSettings()]);
  const isGoogleLook = settings.style === "google";
  const links = ownReviewLinks(settings, googleReviews);
  const rating = toRatingSummary(settings);

  return (
    <section id={id} aria-labelledby="trek-reviews-title" className="flex scroll-mt-16 flex-col gap-4 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <SectionHeading id="trek-reviews-title" eyebrow="From real trekkers" title="Trekker reviews" />
        {!isGoogleLook && rating && (
          <a
            href={rating.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {rating.source === "Google" && <GoogleLogo size={18} />}
            <span className="rounded-sm bg-muted px-2 py-0.5 text-xs font-bold text-ink">
              {rating.rating.toFixed(1)} <span className="sr-only">out of</span>
              <span aria-hidden="true">/</span> 5.0
            </span>
            <span className="text-xs font-bold text-whatsapp">
              {rating.count} reviews on {rating.source}
            </span>
          </a>
        )}
      </div>
      {isGoogleLook && settings.profile && <OwnRatingBar profile={settings.profile} links={links} />}
      <ReviewCarousel reviews={reviews} label="Reviews of this trek" style={settings.style} />
      {/* In Google's look the rating bar holds the links. */}
      <GoogleReviewLinks {...(isGoogleLook ? { profileUrl: null, writeHref: null } : links)} />
    </section>
  );
};
