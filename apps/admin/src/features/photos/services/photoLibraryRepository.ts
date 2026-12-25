import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import { publicPhotoKeys } from "../lib/photoFileKeys";
import { PHOTO_USE_KINDS } from "../types";
import type { LibraryPhoto, PhotoUse, PhotoUseKind } from "../types";
import { PHOTO_COLUMNS, toPhoto } from "./photosRepository";

const isUseKind = (value: string): value is PhotoUseKind => (PHOTO_USE_KINDS as readonly string[]).includes(value);

/** The website's library photos with their sizes ready, newest first (RLS: admins only). Throws when the database can't be read. */
export const listAllPhotos = async (siteId: string): Promise<LibraryPhoto[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("photos")
    .select(`${PHOTO_COLUMNS}, original_name, byte_size, created_at`)
    .eq("site_id", siteId)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load the photo library: ${error.message}`);
  return data
    .filter((row) => row.variant_widths.length > 0)
    .map((row) => ({ ...toPhoto(row), originalName: row.original_name, byteSize: row.byte_size, createdAt: row.created_at }));
};

/**
 * Where a website's photos are used (public.photo_uses): every photo's, or one photo's. It searches the website's texts,
 * so it is asked only where the answer shows or decides something. Throws when the database can't be read.
 */
export const listPhotoUses = async (siteId: string, photoId?: string): Promise<PhotoUse[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("photo_uses", { p_site_id: siteId, ...(photoId && { p_photo_id: photoId }) });
  if (error) throw new Error(`Could not find where photos are used: ${error.message}`);
  return data.flatMap((row) =>
    isUseKind(row.kind) ? [{ photoId: row.photo_id, kind: row.kind, itemId: row.item_id, itemLabel: row.item_label, detail: row.detail }] : [],
  );
};

export class PhotoInUseError extends Error {}

/**
 * Deletes the photo's row if nothing uses it (public.delete_unused_photo: Super admins only) and returns its
 * files to remove from storage; null when it was already gone. Throws PhotoInUseError while it is used.
 */
export const deleteUnusedPhotoRow = async (photoId: string) => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc("delete_unused_photo", { p_photo_id: photoId });
  if (error?.hint === "photo_in_use" || error?.code === "23503") throw new PhotoInUseError("This photo is still used.");
  if (error) throw new Error(`Could not delete photo ${photoId}: ${error.code} ${error.message}`);
  const [row] = data;
  return row ? { masterKey: row.master_key, publicKeys: publicPhotoKeys(photoId, row.file_name, row.variant_widths) } : null;
};

/** Whether this photo is in the website's library (a photo is deleted only from its own website's Photos screen). */
export const isPhotoOfSite = async (photoId: string, siteId: string) => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("photos").select("id").eq("id", photoId).eq("site_id", siteId).maybeSingle();
  if (error) throw new Error(`Could not look up photo ${photoId}: ${error.message}`);
  return data !== null;
};
