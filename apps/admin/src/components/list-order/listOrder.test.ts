import { describe, expect, it } from "vitest";

import type { ListOrderItem } from "./listOrder";
import { listOrderSaveResultOf, moveItem, pinnedIdsOf, pinnedIdsSchema, splitByPins } from "./listOrder";

const item = (id: string, listPosition: number | null = null): ListOrderItem => ({ id, name: id, detail: "", cover: null, listPosition });
const ids = (items: readonly ListOrderItem[]) => items.map((each) => each.id);

describe("Order on the website", () => {
  const items = [item("a"), item("b", 1), item("c"), item("d", 0)];

  it("starts with the saved pins in their order", () => {
    expect(pinnedIdsOf(items)).toEqual(["d", "b"]);
    expect(pinnedIdsOf([item("a"), item("b")])).toEqual([]);
  });

  it("shows the pinned ones in order, then the others in the usual order", () => {
    const { pinned, others } = splitByPins(items, ["b", "d"]);
    expect(ids(pinned)).toEqual(["b", "d"]);
    expect(ids(others)).toEqual(["a", "c"]);
  });

  it("puts an unpinned item back in its usual place and skips a pin that is no longer listed", () => {
    const { pinned, others } = splitByPins(items, ["gone", "d"]);
    expect(ids(pinned)).toEqual(["d"]);
    expect(ids(others)).toEqual(["a", "b", "c"]);
  });

  it("moves an item up or down", () => {
    expect(moveItem(["a", "b", "c"], 2, 0)).toEqual(["c", "a", "b"]);
    expect(moveItem(["a", "b", "c"], 0, 1)).toEqual(["b", "a", "c"]);
  });

  it("accepts each id once, and no more than the database takes", () => {
    const id = "8a5f8f8e-3b0a-4f3e-9d1b-2f6c1f0b9a11";
    expect(pinnedIdsSchema.safeParse([id]).success).toBe(true);
    expect(pinnedIdsSchema.safeParse([]).success).toBe(true);
    expect(pinnedIdsSchema.safeParse([id, id]).success).toBe(false);
    expect(pinnedIdsSchema.safeParse(["not-an-id"]).success).toBe(false);
    expect(pinnedIdsSchema.safeParse(Array.from({ length: 201 }, () => crypto.randomUUID())).success).toBe(false);
  });

  it("tells a deleted item from another failure", () => {
    expect(listOrderSaveResultOf(null)).toBe("saved");
    expect(listOrderSaveResultOf({ code: "P0002" })).toBe("not_found");
    expect(listOrderSaveResultOf({ code: "42501" })).toBe("failed");
  });
});
