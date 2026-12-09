import { Icon } from "@ttn/ui/icon";

import type { ReviewLinks } from "../reviewLinks";

const LINK = "inline-flex items-center gap-1 rounded-sm font-bold text-brand underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * Under a list of reviews: how they were chosen (EU rules ask sites to say), every review on the website's own review
 * page, and where to write one (ownReviewLinks). Links that are null are left out.
 */
export const GoogleReviewLinks = ({ profileUrl, writeHref }: ReviewLinks) => (
  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-caption">
    <p className="m-0 text-muted-foreground">Real reviews, copied word for word. Each links to the original.</p>
    {profileUrl && (
      <a href={profileUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
        See all our reviews on Google
        <Icon name="open_in_new" size={16} />
      </a>
    )}
    {writeHref && (
      <a href={writeHref} target="_blank" rel="nofollow noopener noreferrer" className={LINK}>
        <Icon name="rate_review" size={16} />
        Write a review
      </a>
    )}
  </div>
);
