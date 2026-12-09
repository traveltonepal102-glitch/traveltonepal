import type { Review, ReviewTrekOption } from "../types";

/**
 * `website`: "here" = shown on the website being worked on, "elsewhere" = not shown on it, "" = every review.
 * `trek`: "" = all; "company" = shown here on the home page only (no trek page); otherwise a trek id of this website.
 */
export type ReviewFilters = { query: string; website: "" | "here" | "elsewhere"; trek: string };

export const NO_REVIEW_FILTERS: ReviewFilters = { query: "", website: "here", trek: "" };

export const COMPANY_FILTER = "company";

/** Where the review shows on the website `siteId`; undefined when that website doesn't show it. */
export const placementOn = (review: Pick<Review, "websites">, siteId: string) => review.websites.find((item) => item.siteId === siteId);

/** Reviews matching the search (name, text or title) and filters for the website `siteId`, in the list's order (newest first). */
export const filterReviews = (reviews: readonly Review[], filters: ReviewFilters, siteId: string): Review[] => {
  const query = filters.query.trim().toLowerCase();
  return reviews.filter((review) => {
    const placement = placementOn(review, siteId);
    if (filters.website === "here" && !placement) return false;
    if (filters.website === "elsewhere" && placement) return false;
    if (filters.trek === COMPANY_FILTER && (!placement || placement.trekIds.length > 0)) return false;
    if (filters.trek && filters.trek !== COMPANY_FILTER && !placement?.trekIds.includes(filters.trek)) return false;
    return !query || [review.reviewerName, review.quote, review.title].some((value) => value.toLowerCase().includes(query));
  });
};

/**
 * Where a review shows on the website `siteId`, for the list: "About the company" (its home page) and the names of
 * the treks whose pages show it too, or "Not on this website".
 */
export const reviewTopic = (review: Pick<Review, "websites">, siteId: string, treks: readonly ReviewTrekOption[]) => {
  const placement = placementOn(review, siteId);
  if (!placement) return "Not on this website";
  if (placement.trekIds.length === 0) return "About the company";
  const names = placement.trekIds.map((id) => treks.find((trek) => trek.id === id)?.name ?? "A removed trek");
  return `About the company + ${names.join(", ")}`;
};
