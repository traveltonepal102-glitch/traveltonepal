import { revalidateTag } from "next/cache";

import { env } from "@/env";
import { isAuthorizedRefresh, readRefreshTags } from "@/lib/refreshRequest";

/**
 * The admin calls this after a save so the website shows the change at once: POST { tags: [...] } with
 * "Authorization: Bearer <REVALIDATE_SECRET>" (packages/config/src/websiteCache.ts). The tagged reads are marked
 * stale: the next visitor gets the cached copy at once while the fresh one is built, the visit after that the change.
 */
export const POST = async (request: Request) => {
  // Not set up (no secret): answer as if the route didn't exist.
  if (!env.REVALIDATE_SECRET) return Response.json({ error: "Not found" }, { status: 404 });
  if (!isAuthorizedRefresh(request.headers.get("authorization"), env.REVALIDATE_SECRET)) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tags = readRefreshTags(await request.json().catch(() => null));
  if (!tags) return Response.json({ error: "Send { tags: [...] } with known tags." }, { status: 400 });

  // "max" (decided 2026-12-11, as Trek Langtang's): the saved pages are marked stale, the next visitor still gets the
  // page at once and the fresh one is built behind it; the visit after that shows the change. `{ expire: 0 }` made that
  // first visitor wait for the whole page to be read from the database: after a save, a click took up to 40 s while
  // the database was busy (each read waits up to 8 s, and is tried four times).
  for (const tag of tags) revalidateTag(tag, "max");
  return Response.json({ refreshed: tags });
};
