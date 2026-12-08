/** Seven tiles at most (design: the first large, four beside it, two wide ones under them); the last opens the rest. */
export const SHOWN_TILES = 7;

export type GalleryTile = { className: string; isWide: boolean };

/** How wide a tile is beside the first one on a computer: the up to four tiles fill a 2×2 block, whatever their count. */
const blockSpan = (index: number, count: number) => {
  if (count === 1) return "sm:col-span-2 sm:row-span-2";
  if (count === 2 || (count === 3 && index === 3)) return "sm:col-span-2";
  return "sm:col-span-1";
};

/**
 * Each tile's span, so the grid (two columns on a phone, four from `sm`) has no gap for any number of photos: the first
 * is large; on a computer the next four fill the block beside it and the rest share the row under it; on a phone a last
 * tile left alone takes the row.
 */
export const galleryTiles = (photoCount: number): GalleryTile[] => {
  const total = Math.min(photoCount, SHOWN_TILES);
  const beside = Math.min(total - 1, 4);
  const under = total - 1 - beside;
  return Array.from({ length: total }, (_, index) => {
    if (index === 0) return { className: "col-span-2 row-span-2", isWide: true };
    const phone = index === total - 1 && (total - 1) % 2 === 1 ? "col-span-2" : "";
    const desktop = index <= 4 ? blockSpan(index, beside) : under === 1 ? "sm:col-span-4" : "sm:col-span-2";
    return { className: `${phone} ${desktop}`.trim(), isWide: desktop !== "sm:col-span-1" };
  });
};
