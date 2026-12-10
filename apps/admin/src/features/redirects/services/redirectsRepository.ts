import "server-only";
import { REDIRECT_LIMITS } from "@ttn/config/redirectPaths";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { Redirect } from "../types";

/** Postgres error codes the save can raise. */
const RLS_VIOLATION = "42501";
const UNIQUE_VIOLATION = "23505";
const NOT_FOUND = "P0002";

/** The website's redirects A–Z by old address, with when they were last saved. Throws on a database error. */
export const getRedirects = async (siteId: string): Promise<{ redirects: Redirect[]; updatedAt: string | null }> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_redirects")
    .select("from_path, to_path, is_permanent, updated_at")
    .eq("site_id", siteId)
    .order("from_path")
    .limit(REDIRECT_LIMITS.perSite);
  if (error) throw new Error(`Could not load the redirects: ${error.message}`);

  return {
    redirects: data.map((row) => ({ fromPath: row.from_path, toPath: row.to_path, isPermanent: row.is_permanent })),
    updatedAt: data.reduce<string | null>((latest, row) => (latest && latest > row.updated_at ? latest : row.updated_at), null),
  };
};

export type SaveRedirectsResult = { ok: true } | { ok: false; reason: "forbidden" | "duplicate" | "not_found" | "failed" };

/** Replaces the website's redirects (save_site_redirects, one transaction). */
export const saveRedirects = async (siteId: string, redirects: Redirect[]): Promise<SaveRedirectsResult> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("save_site_redirects", {
    p_site_id: siteId,
    p_redirects: redirects.map((redirect) => ({ from_path: redirect.fromPath, to_path: redirect.toPath, is_permanent: redirect.isPermanent })),
  });
  if (!error) return { ok: true };
  if (error.code === RLS_VIOLATION) return { ok: false, reason: "forbidden" };
  if (error.code === UNIQUE_VIOLATION) return { ok: false, reason: "duplicate" };
  if (error.code === NOT_FOUND) return { ok: false, reason: "not_found" };
  console.error(`save_site_redirects failed: ${error.code} ${error.message}`);
  return { ok: false, reason: "failed" };
};
