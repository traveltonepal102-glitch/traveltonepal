import { z } from "zod";

import { readText, requiredText, text } from "@/lib/forms/formFields";
import { todayInNepal } from "@/utils/formatDateTime";

import { REVIEW_LIMITS as LIMIT, REVIEW_SOURCE_VALUES } from "../constants";
import type { ReviewPlacement, ReviewValues } from "../types";

/** A review's own address on the review site (only https; the database checks the same). */
const reviewLink = z
  .string()
  .trim()
  .min(1, "Paste the link to this review: on Google, Share review › Copy link.")
  .max(LIMIT.url, `Use ${LIMIT.url} characters or fewer.`)
  .pipe(z.url({ protocol: /^https$/, error: "Paste the full link, starting with https://." }));

const stars = z
  .string()
  .transform(Number)
  .pipe(z.number().int().min(1, "Pick the stars the reviewer gave.").max(5, "Pick the stars the reviewer gave."));

/** "YYYY-MM-DD", a real day, not after today in Nepal. */
const reviewDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Pick the date the review was written.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  }, "Pick a real date.")
  .refine((value) => value >= "2000-01-01", "Pick a date from 2000 on.")
  .refine((value) => value <= todayInNepal(), "The date can't be in the future.");

const optionalId = (message: string) =>
  z
    .string()
    .transform((value) => value || null)
    .pipe(z.uuid(message).nullable());

/** The review form (read with readReviewForm). Checked again on the server before saving. */
export const reviewSchema = z.object({
  businessSiteId: z.string().min(1, "Pick whose review it is."),
  source: z.enum(REVIEW_SOURCE_VALUES, "Pick the review site."),
  url: reviewLink,
  reviewerName: requiredText(LIMIT.name, "Enter the reviewer's name as the review site shows it."),
  reviewerCountry: text(LIMIT.country),
  rating: stars,
  title: text(LIMIT.title),
  quote: requiredText(LIMIT.quote, "Paste the review text, word for word."),
  reviewedOn: reviewDate,
  photoId: optionalId("Upload the photo again."),
  photoIds: z.array(z.uuid("Choose the photos again.")).max(LIMIT.photos, `Choose ${LIMIT.photos} photos or fewer.`),
}) satisfies z.ZodType<ReviewValues, unknown>;

/** The review form's FormData as the schema expects it. */
export const readReviewForm = (formData: FormData) => ({
  businessSiteId: readText(formData, "businessSiteId"),
  source: readText(formData, "source"),
  url: readText(formData, "url"),
  reviewerName: readText(formData, "reviewerName"),
  reviewerCountry: readText(formData, "reviewerCountry"),
  rating: readText(formData, "rating"),
  title: readText(formData, "title"),
  quote: readText(formData, "quote"),
  reviewedOn: readText(formData, "reviewedOn"),
  photoId: readText(formData, "photoId"),
  photoIds: formData.getAll("photoIds").flatMap((value) => (typeof value === "string" && value ? [value] : [])),
});

/** The form field holding where the review showed when the form was opened (JSON), to save only what changed since. */
export const LOADED_WEBSITES_FIELD = "websitesLoaded";

const loadedPlacements = z.array(z.object({ siteId: z.string(), trekIds: z.array(z.uuid()) }));

/** Where the review showed when the form was opened; null when the field is missing or broken (the form is then too old to trust). */
export const readLoadedPlacements = (formData: FormData): ReviewPlacement[] | null => {
  try {
    const parsed = loadedPlacements.safeParse(JSON.parse(readText(formData, LOADED_WEBSITES_FIELD)));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
};

/** The form field holding the treks whose pages show a review on one website (one value per trek, in the order picked). */
export const trekFieldOf = (siteId: string) => `trek-${siteId}`;

const trekId = z.uuid("Pick the treks from the list again.");

/**
 * "Where it shows": the websites ticked (`websites`, one checkbox per website) among `siteIds` (the real ones, in their
 * order), each with the treks whose pages show it too (`trek-<site id>`, any number, in the order they were picked, the
 * first being the main one; repeats are dropped). The treks of an unticked website are ignored.
 */
export const readReviewWebsites = (formData: FormData, siteIds: readonly string[]) => {
  const ticked = new Set(formData.getAll("websites"));
  const placements: ReviewPlacement[] = [];
  for (const siteId of siteIds.filter((id) => ticked.has(id))) {
    const values = formData.getAll(trekFieldOf(siteId)).filter((value) => value !== "");
    const treks = z.array(trekId).safeParse(values);
    if (!treks.success) return { ok: false, fieldErrors: { [trekFieldOf(siteId)]: treks.error.issues[0]?.message ?? "Pick the treks again." } } as const;
    placements.push({ siteId, trekIds: [...new Set(treks.data)] });
  }
  return { ok: true, placements } as const;
};
