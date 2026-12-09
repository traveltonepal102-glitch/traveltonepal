import type { ReviewPlacement } from "../types";

/** One website whose "Where it shows" changed: shown there now (on these trek pages, in order), or taken off. */
export type WebsiteChange = { siteId: string; isShown: boolean; trekIds: string[] };

const sameTreks = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((id, index) => id === b[index]);

/**
 * The websites whose ticks changed between the form as it was opened (`loaded`) and as it is sent (`now`), among
 * `siteIds`. Only these are saved, so a website another admin changed meanwhile keeps that change. A change of the
 * treks' order counts: the first is the review's main trek.
 */
export const placementChanges = (loaded: readonly ReviewPlacement[], now: readonly ReviewPlacement[], siteIds: readonly string[]): WebsiteChange[] =>
  siteIds.flatMap((siteId) => {
    const before = loaded.find((item) => item.siteId === siteId);
    const after = now.find((item) => item.siteId === siteId);
    if (!before && !after) return [];
    if (before && after && sameTreks(before.trekIds, after.trekIds)) return [];
    return [{ siteId, isShown: Boolean(after), trekIds: after?.trekIds ?? [] }];
  });
