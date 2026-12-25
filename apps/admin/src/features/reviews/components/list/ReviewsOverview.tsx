"use client";

import { Icon } from "@ttn/ui/icon";
import { useState } from "react";
import type { ReactNode } from "react";

import type { EditorSaveAction } from "@/components/editor/types";
import { primaryButton } from "@/components/ui/buttonStyles";
import { Link } from "@/components/ui/Link";

import { NEW_REVIEW_PATH } from "../../constants";
import { NO_REVIEW_FILTERS, filterReviews, placementOn, reviewTopic } from "../../lib/reviewFilters";
import { businessNameOf } from "../../lib/reviewBusiness";
import type { HomeReviewVideo, Review, ReviewSiteSettings, ReviewWebsite } from "../../types";
import { HomeReviewVideosCard } from "./HomeReviewVideosCard";
import { ReviewFilterBar } from "./ReviewFilterBar";
import { ReviewListCard } from "./ReviewListCard";
import { ReviewSettingsCard } from "./ReviewSettingsCard";

type ReviewsOverviewProps = {
  /** The website "Working on" shows. */
  site: { id: string; name: string };
  /** Every review (shared by every website). */
  reviews: Review[];
  websites: ReviewWebsite[];
  settings: { values: ReviewSiteSettings; saveAction: EditorSaveAction };
  /** Travel To Nepal only: its treks' video reviews and the action that picks the home page's (null on a region website). */
  homeVideos: { videos: HomeReviewVideo[]; saveAction: EditorSaveAction } | null;
  /** The review whose panel is open ("new" while adding). */
  openId: string | null;
  /** The edit drawer, when one is open (it shows over the list). */
  panel: ReactNode;
  /** What the last save did, e.g. "Review saved."; null when there is nothing to say. */
  savedNotice: string | null;
};

/** The Reviews screen: how this website shows reviews (its look and its Google business), then the shared list with filters, and the edit drawer. */
export const ReviewsOverview = ({ site, reviews, websites, settings, homeVideos, openId, panel, savedNotice }: ReviewsOverviewProps) => {
  const [filters, setFilters] = useState(NO_REVIEW_FILTERS);
  const shown = filterReviews(reviews, filters, site.id);
  const onWebsite = reviews.filter((review) => placementOn(review, site.id)).length;
  const treks = websites.find((website) => website.id === site.id)?.treks ?? [];
  const nameOf = (siteId: string) => websites.find((website) => website.id === siteId)?.name ?? siteId;
  const countLabel = `${shown.length} review${shown.length === 1 ? "" : "s"}${shown.length === reviews.length ? "" : ` of ${reviews.length}`}`;

  return (
    <>
      <div className="flex flex-wrap items-start gap-3.5">
        <span className="inline-flex size-12 flex-none items-center justify-center rounded-lg bg-brand-tint text-brand">
          <Icon name="rate_review" size={26} />
        </span>
        <div className="min-w-60 flex-1">
          <h1 className="m-0 flex items-center gap-2.5 font-display text-[28px] leading-tight font-extrabold text-ink max-tablet:text-[22px]">
            Reviews
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-sans text-caption font-bold text-text">{onWebsite} on this website</span>
          </h1>
          <p className="m-0 mt-1 max-w-195 text-muted-foreground">
            Real reviews from Google, copied word for word with the link to each one. One list for every website: each review is added once and shows on the websites ticked for it. A website shows the newest on its home page and a trek&apos;s on that trek&apos;s page.
          </p>
        </div>
        <Link href={NEW_REVIEW_PATH} scroll={false} className={primaryButton}>
          <Icon name="add" />
          Add review
        </Link>
      </div>

      {savedNotice && (
        <p role="status" className="m-0 inline-flex items-center gap-1.5 self-start rounded-full bg-green-tint px-3 py-1 text-caption font-bold text-whatsapp">
          <Icon name="check_circle" size={16} />
          {savedNotice} The websites show the change within seconds.
        </p>
      )}
      <ReviewSettingsCard site={site} settings={settings.values} saveAction={settings.saveAction} />
      {homeVideos && <HomeReviewVideosCard videos={homeVideos.videos} saveAction={homeVideos.saveAction} />}
      <ReviewFilterBar filters={filters} onChange={setFilters} treks={treks} countLabel={countLabel} />

      <ul className="m-0 grid list-none gap-3.5 p-0 tablet:grid-cols-2 desktop:grid-cols-3">
        {shown.map((review) => (
          <li key={review.id}>
            <ReviewListCard
              review={review}
              topic={reviewTopic(review, site.id, treks)}
              businessName={businessNameOf(websites, review.businessSiteId)}
              isShownHere={Boolean(placementOn(review, site.id))}
              addedOnName={review.addedOn === site.id ? null : nameOf(review.addedOn)}
              isOpen={review.id === openId}
            />
          </li>
        ))}
        {!shown.length && (
          <li className="rounded-lg border border-dashed border-line-strong bg-surface px-6 py-10 text-center text-muted-foreground tablet:col-span-full">
            {reviews.length
              ? filters.website === "here"
                ? "This website shows no review yet. Pick “All reviews” to tick one another website added, or add one with “Add review”."
                : "No review matches these filters."
              : "No reviews yet. When a trekker reviews you on Google, add it here with “Add review” (on Google: Share review › Copy link)."}
          </li>
        )}
      </ul>
      {panel}
    </>
  );
};
