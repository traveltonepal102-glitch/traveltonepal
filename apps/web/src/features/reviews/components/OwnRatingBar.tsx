import { GoogleRatingBar } from "@ttn/ui/google-reviews/GoogleRatingBar";
import type { OwnReviewProfile } from "@ttn/site-data/reviewSettings";

import type { ReviewLinks } from "../reviewLinks";
import { REVIEW_WORDS } from "../reviewWords";

type OwnRatingBarProps = { profile: OwnReviewProfile; links: ReviewLinks };

/** Google's rating bar over reviews in Google's look: the website's own review page's rating (when typed) and links. */
export const OwnRatingBar = ({ profile, links }: OwnRatingBarProps) => (
  <GoogleRatingBar
    rating={profile.rating}
    ratingLabel={profile.rating?.value.toFixed(1) ?? ""}
    profileUrl={links.profileUrl ?? ""}
    writeHref={links.writeHref}
    words={REVIEW_WORDS}
  />
);
