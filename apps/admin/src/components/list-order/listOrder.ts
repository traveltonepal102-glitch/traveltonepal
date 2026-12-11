import { z } from "zod";

import type { Photo } from "@/features/photos/types";

/**
 * One published trek or travel guide in "Order on the website" (decided 2026-12-11). The panel gets them in the
 * website's usual order (treks: popular, then A–Z; guides: newest first) with their saved position, if pinned.
 */
export type ListOrderItem = {
  id: string;
  name: string;
  /** A short line under the name, e.g. "14 days · Langtang" or "Published 3 Dec 2026". */
  detail: string;
  cover: Photo | null;
  /** 0, 1, 2… when pinned; null when it follows the usual order. */
  listPosition: number | null;
};

/** The ids of the pinned items, in their saved order. */
export const pinnedIdsOf = (items: readonly ListOrderItem[]): string[] =>
  items.flatMap((item) => (item.listPosition === null ? [] : [{ id: item.id, position: item.listPosition }])).toSorted((a, b) => a.position - b.position).map(({ id }) => id);

/** The pinned items in `pinnedIds`' order, then the others in the usual order (an unpinned item goes back to its place). */
export const splitByPins = (items: readonly ListOrderItem[], pinnedIds: readonly string[]) => {
  const byId = new Map(items.map((item) => [item.id, item]));
  return {
    pinned: pinnedIds.flatMap((id) => byId.get(id) ?? []),
    others: items.filter((item) => !pinnedIds.includes(item.id)),
  };
};

/** `items` with the one at `from` moved to `to`. */
export const moveItem = <Item>(items: readonly Item[], from: number, to: number): Item[] => {
  const next = [...items];
  const [item] = next.splice(from, 1);
  if (item !== undefined) next.splice(to, 0, item);
  return next;
};

/** As many as save_trek_list_order and save_guide_list_order take. */
export const MAX_PINNED = 200;

/** The pinned ids a save sends (the hidden "itemId" fields, in order): each a uuid, each once. */
export const pinnedIdsSchema = z
  .array(z.uuid())
  .max(MAX_PINNED)
  .refine((ids) => new Set(ids).size === ids.length);

/** What saving the order can answer: `not_found` when an item was deleted (or moved) in the meantime. */
export type ListOrderSaveResult = "saved" | "not_found" | "failed";

const NOT_FOUND = "P0002";

/** Calls save_trek_list_order / save_guide_list_order's error code a result. */
export const listOrderSaveResultOf = (error: { code: string } | null): ListOrderSaveResult => (!error ? "saved" : error.code === NOT_FOUND ? "not_found" : "failed");
