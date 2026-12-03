import { z } from "zod";

import { libraryVideoId } from "@/features/videos/schemas/videoSchema";
import { readList, requiredText, text } from "@/lib/forms/formFields";

import { MAX_REVIEW_VIDEOS, REVIEW_VIDEO_LIMITS as LIMIT } from "../constants";
import type { TrekReviewVideoChoice } from "../types";

const reviewVideoSchema = z.object({
  id: z
    .string()
    .transform((value) => value || null)
    .pipe(z.uuid().nullable()),
  youtubeId: libraryVideoId,
  coverPhotoId: z.uuid("Choose a cover photo: visitors see it until they allow YouTube."),
  name: requiredText(LIMIT.name, "Write the trekker's name."),
  country: text(LIMIT.country),
  quote: text(LIMIT.quote),
}) satisfies z.ZodType<TrekReviewVideoChoice, unknown>;

/** The trek's video reviews in page order (the database checks each video is in the library and each cover is this website's). */
export const reviewVideosSchema = z.array(reviewVideoSchema).max(MAX_REVIEW_VIDEOS, `Up to ${MAX_REVIEW_VIDEOS} video reviews.`);

const FIELDS = ["reviewVideoId", "reviewVideoYoutubeId", "reviewVideoCoverId", "reviewVideoName", "reviewVideoCountry", "reviewVideoQuote"] as const;

/** Video reviews in FormData: one of each field per video, in page order (ReviewVideosCard). */
export const readReviewVideos = (formData: FormData) => {
  const [ids, youtubeIds, coverIds, names, countries, quotes] = FIELDS.map((name) => readList(formData, name));
  return (youtubeIds ?? []).map((youtubeId, index) => ({
    id: ids?.[index] ?? "",
    youtubeId,
    coverPhotoId: coverIds?.[index] ?? "",
    name: names?.[index] ?? "",
    country: countries?.[index] ?? "",
    quote: quotes?.[index] ?? "",
  }));
};
