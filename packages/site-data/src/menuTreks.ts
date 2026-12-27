/** How many treks a region website's "Treks" menu lists; its Treks page has them all. */
export const MENU_TREK_COUNT = 5;

type MenuTrek = { hasPage: boolean; isPopular: boolean };

/**
 * The treks in a region website's menu (decided 2026-12-27, as Travel To Nepal's "Popular treks": with every trek in
 * it, the popular ones were lost): the main trek, then the ones marked "Popular" in the trek editor, then the others until the menu
 * is full, each group in the website's own order (`byTrekListOrder`). Only treks with a page.
 */
export const toMenuTreks = <Trek extends MenuTrek>(mainTrek: Trek | null, others: readonly Trek[]): Trek[] =>
  [...(mainTrek ? [mainTrek] : []), ...others.toSorted((a, b) => Number(b.isPopular) - Number(a.isPopular))].filter((trek) => trek.hasPage).slice(0, MENU_TREK_COUNT);
