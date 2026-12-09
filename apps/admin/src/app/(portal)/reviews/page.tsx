import { MAIN_SITE_ID } from "@ttn/config/sites";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { removeReview } from "@/features/reviews/actions/removeReview";
import { saveHomeReviewVideos } from "@/features/reviews/actions/saveHomeReviewVideos";
import { saveReview } from "@/features/reviews/actions/saveReview";
import { saveReviewSettings } from "@/features/reviews/actions/saveReviewSettings";
import { ReviewPanel } from "@/features/reviews/components/editor/ReviewPanel";
import { ReviewsOverview } from "@/features/reviews/components/list/ReviewsOverview";
import { EMPTY_REVIEW_VALUES, SAVED_NOTICES } from "@/features/reviews/constants";
import { listHomeReviewVideos } from "@/features/reviews/services/homeReviewVideosRepository";
import { listReviewWebsites, listReviews } from "@/features/reviews/services/reviewsRepository";
import { getReviewSiteSettings } from "@/features/reviews/services/reviewSettingsRepository";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";

export const metadata: Metadata = { title: ADMIN_SECTIONS.reviews.label };

/**
 * Reviews, one list shared by every website (2026-12-09), seen from the website "Working on" shows: how it shows
 * reviews (its look and its own Google business), and which reviews it shows. "?review=<id>" opens a review's edit panel
 * beside the list, "?review=new" an empty one; "?saved=…" says what the last save did.
 */
const ReviewsPage = async ({ searchParams }: PageProps<"/reviews">) => {
  const admin = await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const isSuperAdmin = admin.role === "super_admin";
  const [reviews, websites, settings, homeVideos, { review: openParam, saved }] = await Promise.all([
    listReviews(),
    listReviewWebsites(),
    getReviewSiteSettings(site.id),
    // Only Travel To Nepal's home page has a video reviews section.
    site.id === MAIN_SITE_ID ? listHomeReviewVideos(site.id) : null,
    searchParams,
  ]);

  const openId = typeof openParam === "string" ? openParam : null;
  const open = reviews.find((review) => review.id === openId) ?? null;
  const isAdding = openId === "new";
  // A new review is of this website's own business, until "Review of" says otherwise.
  const newValues = { ...EMPTY_REVIEW_VALUES, businessSiteId: site.id };

  const panel = (open || isAdding) && (
    <ReviewPanel
      // A fresh form for each review (nothing typed for one review carries over to another).
      key={open?.id ?? "new"}
      action={saveReview.bind(null, site.id, open?.id ?? null)}
      review={open}
      values={open ?? newValues}
      placements={open?.websites ?? [{ siteId: site.id, trekIds: [] }]}
      websites={websites}
      currentSiteId={site.id}
      removeAction={open && isSuperAdmin ? removeReview.bind(null, site.id, open.id) : null}
    />
  );

  const savedNotice = Object.entries(SAVED_NOTICES).find(([notice]) => notice === saved)?.[1] ?? null;

  return (
    <ReviewsOverview
      // A fresh screen per website: its forms and filters never keep another website's choices after "Working on" changes.
      key={site.id}
      site={{ id: site.id, name: site.name }}
      reviews={reviews}
      websites={websites}
      settings={{ values: settings, saveAction: saveReviewSettings.bind(null, site.id) }}
      homeVideos={homeVideos && { videos: homeVideos, saveAction: saveHomeReviewVideos.bind(null, site.id) }}
      openId={open?.id ?? (isAdding ? "new" : null)}
      panel={panel || null}
      savedNotice={panel ? null : savedNotice}
    />
  );
};

export default ReviewsPage;
