import type { HomeGuide } from "@/features/home/types";

const RELATED_COUNT = 3;

/** By main slugs: a guide's related guides are named by theirs, the same in every language. */
type RelatedTo = { mainSlug: string; topic: string; regionSlugs: readonly string[]; relatedSlugs: readonly string[] };

/** "Keep reading": the blog's own picks first, then the closest others (same region, then same topic, keeping the list's order within each), never itself. */
export const pickRelatedBlogs = <T extends HomeGuide>(blog: RelatedTo, guides: readonly T[], count = RELATED_COUNT): T[] => {
  const others = guides.filter((guide) => guide.mainSlug !== blog.mainSlug);
  const picked = blog.relatedSlugs.flatMap((slug) => others.find((guide) => guide.mainSlug === slug) ?? []);
  const closeness = (guide: HomeGuide) => (guide.regionSlugs.some((region) => blog.regionSlugs.includes(region)) ? 2 : 0) + (guide.topic === blog.topic ? 1 : 0);
  const rest = others.filter((guide) => !picked.includes(guide)).toSorted((a, b) => closeness(b) - closeness(a));
  return [...picked, ...rest].slice(0, count);
};
