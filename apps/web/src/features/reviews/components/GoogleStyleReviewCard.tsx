import { ABOVE_REVIEW_LINK, GOOGLE_MORE_BUTTON, GoogleReviewCard } from "@ttn/ui/google-reviews/GoogleReviewCard";
import { GoogleReviewAvatar } from "@ttn/ui/google-reviews/GoogleReviewAvatar";

import { ClampedText } from "@/components/shared/ClampedText";
import { SiteImage } from "@/components/ui/SiteImage";

import { REVIEW_WORDS } from "../reviewWords";
import type { Review } from "../types";
import { ReviewPhotos } from "./ReviewPhotos";

/** "Read more" as a plain button in Google's blue (the website's ClampedText button carries no look of its own). */
const MORE_BUTTON = `${GOOGLE_MORE_BUTTON} cursor-pointer rounded-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-google-blue`;

/** The source's id as the shared card takes it. */
const SOURCE_IDS = { Google: "google", Tripadvisor: "tripadvisor" } as const;

/**
 * One review in Google's look (admin › Reviews › "Google's look"; shared parts in @ttn/ui/google-reviews), as a
 * carousel slide: the whole card opens the review on Google; "Read more" and the photos (each opening the photo
 * viewer) sit above that link.
 */
export const GoogleStyleReviewCard = ({ review }: { review: Review }) => (
  <GoogleReviewCard
    as="div"
    className="h-full"
    name={review.name}
    url={review.url}
    // The database keeps ratings between 1 and 5, so a missing one never shows.
    rating={review.rating ?? 0}
    when={review.age}
    source={SOURCE_IDS[review.source]}
    business={review.business}
    words={REVIEW_WORDS}
    avatar={<GoogleReviewAvatar name={review.name} image={review.photo && <SiteImage image={{ ...review.photo, alt: "" }} sizes="40px" className="object-cover" />} />}
    photos={
      review.photos.length > 0 && (
        <div className={ABOVE_REVIEW_LINK}>
          <ReviewPhotos photos={review.photos} reviewer={review.name} />
        </div>
      )
    }
  >
    {review.title && <p className="m-0 font-semibold">“{review.title}”</p>}
    <ClampedText lines={5} className="text-sm leading-[1.6]" buttonClassName={MORE_BUTTON}>
      <blockquote cite={review.url} className="m-0">
        {review.quote}
      </blockquote>
    </ClampedText>
  </GoogleReviewCard>
);
