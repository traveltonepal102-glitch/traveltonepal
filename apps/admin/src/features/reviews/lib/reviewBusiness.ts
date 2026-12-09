import type { ReviewWebsite } from "../types";

/** The business a review is of, as the websites name it: that website's Google business name, else the website's name. */
export const businessNameOf = (websites: readonly Pick<ReviewWebsite, "id" | "name" | "businessName">[], siteId: string): string => {
  const website = websites.find((item) => item.id === siteId);
  return website?.businessName ?? website?.name ?? siteId;
};
