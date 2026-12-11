import type { ListOrderItem } from "@/components/list-order/listOrder";

import type { Trek } from "../types";

/** How the websites order the treks nobody pinned (`byRecommended` on Travel To Nepal, `byTrekListOrder` on a region website). */
export const TREK_USUAL_ORDER = "popular treks first, then A–Z";

/**
 * The website's published treks for "Order on the website", in the usual order: popular first, then A–Z. A region
 * website's main trek is left out (its home page, always first in its menus).
 */
export const toTrekOrderItems = (treks: readonly Trek[], homeTrekId: string | null): ListOrderItem[] =>
  treks
    .filter((trek) => trek.status === "published" && trek.id !== homeTrekId)
    .toSorted((a, b) => Number(b.isPopular) - Number(a.isPopular) || a.name.localeCompare(b.name))
    .map((trek) => ({
      id: trek.id,
      name: trek.name,
      detail: [trek.days ? `${trek.days} days` : "", trek.regionName, trek.isPopular ? "Popular" : ""].filter(Boolean).join(" · "),
      cover: trek.photos.cover,
      listPosition: trek.listPosition,
    }));
