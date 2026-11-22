import { datesJsonLd } from "@ttn/site-data/pageDates";

import { ROUTES, blogsPagePath, pagePath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

import { BLOGS_PER_PAGE, blogPageCount, splitFeaturedBlog } from "./blogFiltering";
import type { BlogsPageData } from "./types";

/** "Blogs" on the first page of the list, "Blogs (page 2)" after it: no two pages share a title. */
export const blogsPageTitle = (title: string, page: number) => (page > 1 ? `${title} (page ${page})` : title);

/** How many pages the list has: the "Start here" blog sits above the first page, so the pages hold the others. */
export const blogsListPageCount = ({ guides, featuredSlug }: BlogsPageData, perPage = BLOGS_PER_PAGE) => blogPageCount(splitFeaturedBlog(guides, featuredSlug).listed.length, perPage);

/**
 * One page of the list as a CollectionPage (with its dates) naming the blogs that page shows, numbered through the whole
 * list (the "Start here" blog first, on page 1), and the breadcrumb.
 */
export const blogsJsonLd = ({ top, guides, featuredSlug }: BlogsPageData, page = 1, perPage = BLOGS_PER_PAGE) => {
  const { featured, listed } = splitFeaturedBlog(guides, featuredSlug);
  const before = featured ? 1 : 0;
  const first = (page - 1) * perPage;
  const shown = [...(featured && page === 1 ? [{ guide: featured, position: 1 }] : []), ...listed.slice(first, first + perPage).map((guide, index) => ({ guide, position: before + first + index + 1 }))];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absoluteUrl(blogsPagePath(page)),
        name: blogsPageTitle(top.seo.title, page),
        description: top.seo.description,
        ...datesJsonLd(top.dates),
        mainEntity: {
          "@type": "ItemList",
          itemListElement: shown.map(({ guide, position }) => ({ "@type": "ListItem", position, name: guide.title, url: absoluteUrl(pagePath(guide.slug)) })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl(ROUTES.home) },
          { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl(ROUTES.blogs) },
        ],
      },
    ],
  };
};
