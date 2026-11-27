import { isAuthorizedRefresh, readRefreshTags } from "@ttn/site-data/refreshRequest";
import { revalidateTag } from "next/cache";

import { env } from "@/env";

/** The admin calls this after a save so the website shows the change at once: POST { tags: [...] } with "Authorization: Bearer <REVALIDATE_SECRET>". */
export const POST = async (request: Request) => {
  if (!env.REVALIDATE_SECRET) return Response.json({ error: "Not found" }, { status: 404 });
  if (!isAuthorizedRefresh(request.headers.get("authorization"), env.REVALIDATE_SECRET)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const tags = readRefreshTags(await request.json().catch(() => null));
  if (!tags) return Response.json({ error: "Send { tags: [...] } with known tags." }, { status: 400 });

  // robots.txt and sitemap.xml need nothing: they read the database on each request (features/sitemap).
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  return Response.json({ refreshed: tags });
};
