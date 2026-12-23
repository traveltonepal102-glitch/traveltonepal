import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

import type { TrekListIds } from "../json-entry/toTrekTranslationForm";

/** The ids of a trek's days and group prices in their order, which a save in another language must send back unchanged. */
export const getTrekListIds = async (trekId: string): Promise<TrekListIds> => {
  const supabase = await createSupabaseServerClient();
  const [days, prices] = await Promise.all([
    supabase.from("trek_days").select("id").eq("trek_id", trekId).order("position"),
    supabase.from("trek_group_prices").select("id").eq("trek_id", trekId).order("position"),
  ]);
  if (days.error || prices.error) throw new Error(`Could not read the days and prices of trek ${trekId}: ${(days.error ?? prices.error)?.message}`);
  return { dayIds: days.data.map((day) => day.id), priceIds: prices.data.map((price) => price.id) };
};
