import "server-only";

import type { ListOrderSaveResult } from "@/components/list-order/listOrder";
import { listOrderSaveResultOf } from "@/components/list-order/listOrder";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/** Pins the website's travel guides `articleIds` first in its lists, in this order, and unpins its others (save_guide_list_order). */
export const saveGuideListOrder = async (siteId: string, articleIds: string[]): Promise<ListOrderSaveResult> => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.rpc("save_guide_list_order", { p_site_id: siteId, p_article_ids: articleIds });
  if (error) console.error(`save_guide_list_order failed: ${error.code} ${error.message}`);
  return listOrderSaveResultOf(error);
};
