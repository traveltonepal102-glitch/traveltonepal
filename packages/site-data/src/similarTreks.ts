/**
 * The treks a region website's "Other treks" shows on a trek's page (Home = its main trek): the ones the trek picked in
 * the trek editor's "Similar treks" (`web_trek_pages.similar_slugs`, main slugs of published treks), in the admin's
 * order, and only those. A pick not among `others` (the page's own trek, or one the website doesn't list) is left out;
 * with none left, all of `others`, as before the admin picked any.
 */
export const toSimilarTreks = <Trek extends { mainSlug: string }>(others: readonly Trek[], pickedMainSlugs: readonly string[]): Trek[] => {
  const picked = pickedMainSlugs.flatMap((slug) => others.filter((trek) => trek.mainSlug === slug));
  return picked.length > 0 ? picked : [...others];
};
