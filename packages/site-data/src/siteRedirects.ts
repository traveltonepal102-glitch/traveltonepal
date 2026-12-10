import { isRedirectTarget, redirectPathKey } from "@ttn/config/redirectPaths";

import type { WebSiteRedirectRow } from "./database.types";

/** Where a website's old address leads (admin › Redirects, `web_site_redirects`). */
export type SiteRedirect = { toPath: string; isPermanent: boolean };

/** The most redirects in a row that are followed at once (the admin refuses a circle; this only guards against one). */
const MAX_STEPS = 10;

/**
 * The redirect for a visited address that no page answered, or null. The address is looked up the way the admin keeps
 * it (`redirectPathKey`: lower case, no trailing slash). When the target is itself an old address in the list, the
 * redirect goes straight to the end of the chain (one redirect for visitors and Google), permanent only when every step
 * is; a target the database wouldn't take, or a circle, is ignored.
 */
export const findSiteRedirect = (rows: readonly WebSiteRedirectRow[], visitedPath: string): SiteRedirect | null => {
  const byPath = new Map(rows.map((row) => [row.from_path, row]));
  const seen = new Set<string>();
  let key = redirectPathKey(visitedPath);
  let toPath: string | null = null;
  let isPermanent = true;

  for (let step = 0; step < MAX_STEPS; step += 1) {
    const row = key === "/" ? undefined : byPath.get(key);
    if (!row) return toPath === null ? null : { toPath, isPermanent };
    if (!isRedirectTarget(row.to_path)) return null;
    seen.add(key);
    toPath = row.to_path;
    isPermanent &&= row.is_permanent;
    if (!toPath.startsWith("/")) return { toPath, isPermanent };
    key = redirectPathKey(toPath);
    if (seen.has(key)) return null;
  }
  return null;
};
