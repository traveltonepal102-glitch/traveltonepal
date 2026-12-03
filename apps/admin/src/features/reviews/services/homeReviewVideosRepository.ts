import "server-only";

import { PHOTO_COLUMNS, toPhoto } from "@/features/photos/services/photosRepository";
import { contentLocaleOf } from "@/features/sites/lib/contentLocale";
import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { HomeReviewVideo } from "../types";

/**
 * Every video review of the website's treks (added in the trek editor), for Travel To Nepal's home page choice: the
 * ones on the home page first in their order, then the others by trek. Throws when the database can't be read.
 */
export const listHomeReviewVideos = async (siteId: string): Promise<HomeReviewVideo[]> => {
  const [supabase, locale] = await Promise.all([createSupabaseServerClient(), contentLocaleOf(siteId)]);
  const { data, error } = await supabase
    .from("trek_review_videos")
    .select(
      `id, position, youtube_id, reviewer_name, show_on_home, home_position,
       cover:photos!trek_review_videos_cover_photo_id_fkey(${PHOTO_COLUMNS}),
       trek:treks!inner(site_id, slug, trek_translations(locale, name))`,
    )
    .eq("trek.site_id", siteId);
  if (error) throw new Error(`Could not load the video reviews: ${error.message}`);

  const rows = data.map((row) => ({
    video: {
      id: row.id,
      youtubeId: row.youtube_id,
      name: row.reviewer_name,
      trekName: row.trek.trek_translations.find((text) => text.locale === locale)?.name || row.trek.slug,
      cover: row.cover ? toPhoto(row.cover) : null,
      isOnHome: row.show_on_home,
    },
    homePosition: row.home_position ?? 0,
    position: row.position,
  }));
  return rows
    .toSorted((a, b) => {
      if (a.video.isOnHome !== b.video.isOnHome) return a.video.isOnHome ? -1 : 1;
      if (a.video.isOnHome) return a.homePosition - b.homePosition;
      return a.video.trekName.localeCompare(b.video.trekName) || a.position - b.position;
    })
    .map((row) => row.video);
};

/** Puts `ids` on the home page in this order; the website's other video reviews leave it (save_home_review_videos). */
export const saveHomeReviewVideos = async (siteId: string, ids: string[]): Promise<boolean> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("save_home_review_videos", { p_site_id: siteId, p_ids: ids });
  if (!error) return true;
  console.error(`save_home_review_videos failed: ${error.code} ${error.message}`);
  return false;
};
