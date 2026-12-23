import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

/** The ids of a guide's sections in their order, which a save in another language must send back unchanged. */
export const getArticleSectionIds = async (articleId: string): Promise<string[]> => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from("article_sections").select("id").eq("article_id", articleId).order("position");
  if (error) throw new Error(`Could not read the sections of travel guide ${articleId}: ${error.message}`);
  return data.map((section) => section.id);
};
