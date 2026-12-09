import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { ReviewSiteSettings } from "../types";

/** How the website shows its reviews and its own Google business; its own look and no business until saved. */
export const getReviewSiteSettings = async (siteId: string): Promise<ReviewSiteSettings> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("site_review_settings").select("style, business_name, business_url, rating, review_count").eq("site_id", siteId).maybeSingle();
  if (error) throw new Error(`Could not load the review settings: ${error.message}`);
  const business =
    data?.business_name && data.business_url
      ? { name: data.business_name, url: data.business_url, rating: data.rating === null ? null : Number(data.rating), reviewCount: data.review_count }
      : null;
  return { style: data?.style ?? "site", business };
};

/** Saves how the website `siteId` shows its reviews and its own Google business (for that website only). False when the save failed. */
export const saveReviewSiteSettings = async (siteId: string, { style, business }: ReviewSiteSettings): Promise<boolean> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("site_review_settings").upsert({
    site_id: siteId,
    style,
    business_name: business?.name ?? null,
    business_url: business?.url ?? null,
    rating: business?.rating ?? null,
    review_count: business?.reviewCount ?? null,
    updated_at: new Date().toISOString(),
  });
  if (error) console.error(`Saving the review settings failed: ${error.code} ${error.message}`);
  return !error;
};
