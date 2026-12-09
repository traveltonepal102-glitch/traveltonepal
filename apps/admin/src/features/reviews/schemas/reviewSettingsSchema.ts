import { z } from "zod";

import { readText, requiredText } from "@/lib/forms/formFields";

import { REVIEW_LIMITS as LIMIT, REVIEW_STYLE_VALUES } from "../constants";
import type { ReviewBusiness, ReviewSiteSettings } from "../types";

/** "4.9" or "4,9" → 4.9; one decimal, 1.0–5.0, as review sites show it. */
const overallRating = z
  .string()
  .trim()
  .transform((value) => Number(value.replace(",", ".")))
  .pipe(z.number("Enter the rating as a number, e.g. 4.9.").min(1, "The rating is between 1.0 and 5.0.").max(5, "The rating is between 1.0 and 5.0."))
  .refine((value) => Number.isInteger(value * 10), "Use one decimal, e.g. 4.9.");

const reviewCount = z
  .string()
  .trim()
  .transform((value) => Number(value.replace(/[,\s]/g, "")))
  .pipe(z.number("Enter the number of reviews.").int("Enter a whole number.").min(1, "Enter at least 1.").max(100000, "That's too many."));

/** The business's reviews page on Google (only https; the database checks the same). */
const pageLink = z
  .string()
  .trim()
  .min(1, "Paste the link to the business's reviews on Google, or clear the name too.")
  .max(LIMIT.url, `Use ${LIMIT.url} characters or fewer.`)
  .pipe(z.url({ protocol: /^https$/, error: "Paste the full link, starting with https://." }));

/**
 * The website's review settings form: the look (`style`), and its Google business: name and reviews link together
 * (`businessName`, `businessUrl`; both empty: none, so no rating shows), and the overall rating with the number of
 * reviews, both or neither (`rating`, `reviewCount`; they need the business). Field names are the value names.
 */
export const readReviewSettingsForm = (formData: FormData) => {
  const fieldErrors: Record<string, string> = {};
  const errorOf = (error: z.ZodError) => error.issues[0]?.message ?? "Check this field.";

  const style = z.enum(REVIEW_STYLE_VALUES).safeParse(readText(formData, "style"));
  if (!style.success) fieldErrors.style = "Pick how the reviews look.";

  const nameText = readText(formData, "businessName").trim();
  const urlText = readText(formData, "businessUrl").trim();
  const ratingText = readText(formData, "rating").trim();
  const countText = readText(formData, "reviewCount").trim();
  const hasBusiness = Boolean(nameText || urlText);

  let business: ReviewBusiness | null = null;
  if (hasBusiness) {
    const name = requiredText(LIMIT.businessName, "Enter the business name as Google shows it, or clear the link too.").safeParse(nameText);
    const url = pageLink.safeParse(urlText);
    if (!name.success) fieldErrors.businessName = errorOf(name.error);
    if (!url.success) fieldErrors.businessUrl = errorOf(url.error);

    let rating: number | null = null;
    let count: number | null = null;
    if (ratingText || countText) {
      if (!ratingText) fieldErrors.rating = "Enter the rating too, or clear both.";
      if (!countText) fieldErrors.reviewCount = "Enter the number of reviews too, or clear both.";
      const parsedRating = ratingText ? overallRating.safeParse(ratingText) : null;
      const parsedCount = countText ? reviewCount.safeParse(countText) : null;
      if (parsedRating && !parsedRating.success) fieldErrors.rating = errorOf(parsedRating.error);
      if (parsedCount && !parsedCount.success) fieldErrors.reviewCount = errorOf(parsedCount.error);
      rating = parsedRating?.success ? parsedRating.data : null;
      count = parsedCount?.success ? parsedCount.data : null;
    }
    if (name.success && url.success) business = { name: name.data, url: url.data, rating, reviewCount: count };
  } else if (ratingText || countText) {
    fieldErrors.businessName = "Enter the business name and its link to show a rating.";
  }

  if (Object.keys(fieldErrors).length || !style.success) return { ok: false, fieldErrors } as const;
  const settings: ReviewSiteSettings = { style: style.data, business };
  return { ok: true, settings } as const;
};
