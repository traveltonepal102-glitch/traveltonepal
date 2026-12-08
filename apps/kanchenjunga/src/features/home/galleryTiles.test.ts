import { describe, expect, it } from "vitest";

import { galleryTiles } from "./galleryTiles";

/** Cells each tile covers in a four-column grid, to check that a layout has no gap. */
const desktopCells = (className: string) => {
  const cols = Number(/sm:col-span-(\d)/.exec(className)?.[1] ?? /(?:^| )col-span-(\d)/.exec(className)?.[1] ?? 1);
  const rows = Number(/row-span-(\d)/.exec(className)?.[1] ?? 1);
  return cols * rows;
};

describe("galleryTiles", () => {
  it("fills whole rows on a computer for two to seven photos", () => {
    for (const count of [2, 3, 4, 5, 6, 7, 12]) {
      const cells = galleryTiles(count).reduce((sum, tile) => sum + desktopCells(tile.className), 0);
      expect(cells % 4, `${count} photos`).toBe(0);
    }
  });

  it("shows seven tiles at most", () => {
    expect(galleryTiles(12)).toHaveLength(7);
  });

  it("gives the sixth tile the whole row when there are six photos", () => {
    expect(galleryTiles(6)[5].className).toBe("col-span-2 sm:col-span-4");
  });

  it("keeps the design's layout for seven photos", () => {
    expect(galleryTiles(7).map((tile) => tile.className)).toEqual([
      "col-span-2 row-span-2",
      "sm:col-span-1",
      "sm:col-span-1",
      "sm:col-span-1",
      "sm:col-span-1",
      "sm:col-span-2",
      "sm:col-span-2",
    ]);
  });
});
