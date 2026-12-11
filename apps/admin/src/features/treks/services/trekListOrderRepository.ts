import "server-only";

import type { ListOrderSaveResult } from "@/components/list-order/listOrder";
import { listOrderSaveResultOf } from "@/components/list-order/listOrder";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Pins the website's treks `trekIds` first in its lists, in this order, and unpins its others (save_trek_list_order). */
export const saveTrekListOrder = async (siteId: string, trekIds: string[]): Promise<ListOrderSaveResult> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("save_trek_list_order", { p_site_id: siteId, p_trek_ids: trekIds });
  if (error) console.error(`save_trek_list_order failed: ${error.code} ${error.message}`);
  return listOrderSaveResultOf(error);
};
