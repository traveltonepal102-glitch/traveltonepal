import type { SitePageSlug, WebPageSeoOverrideRow, WebSitePageRow, WebTravelGuideRow, WebTrekRow } from "@ttn/site-data/database.types";
import { latestOf, toPageDates } from "@ttn/site-data/pageDates";

import { LEGAL_PAGES } from "@/features/legal/legalPages";
import { toPageSeoOverrides } from "@/features/site-pages/pageSeoOverrides";
import { ROUTES, pagePath } from "@/lib/routes";

/** The fixed pages the sitemap lists, by their row in the admin's Pages. */
const FIXED_PAGES = [
  { slug: "about", path: ROUTES.about },
  { slug: "contact", path: ROUTES.contact },
  { slug: "travel-guides", path: ROUTES.blogs },
] as const;

const LISTED_LEGAL_PAGES = LEGAL_PAGES.filter((page) => page.isListed);

/** The fixed pages' rows the sitemap reads: Home, the pages above and the listed legal pages. */
export const SITEMAP_PAGE_SLUGS: readonly SitePageSlug[] = ["home", ...FIXED_PAGES.map((page) => page.slug), ...LISTED_LEGAL_PAGES.map((page) => page.slug)];

/** What the sitemap is made of, read straight from the database (sitemapSource.ts). */
export type SitemapSource = {
  homeTrekSlug: string | null;
  pages: readonly Pick<WebSitePageRow, "slug" | "published_at" | "updated_at" | "content">[];
  treks: readonly Pick<WebTrekRow, "slug" | "updated_at" | "has_page">[];
  blogs: readonly Pick<WebTravelGuideRow, "slug" | "published_on" | "updated_on">[];
  seoOverrides: readonly WebPageSeoOverrideRow[];
};

export type SitemapEntry = { path: string; modified?: string };

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** A legal page's "Last updated" day (Pages › Legal), as its page dates it; "" when none is set. */
const lastUpdatedOf = (content: unknown) => {
  const value = content && typeof content === "object" && "lastUpdated" in content ? content.lastUpdated : "";
  return typeof value === "string" && DAY.test(value) ? value : "";
};

/**
 * The pages Google may list, each dated as its page dates itself: Home (its top or its main trek, whichever was saved
 * last; the main trek's own address redirects to it), About, Contact, Blogs, Treks, Book, the other treks with a page and the blogs
 * (less the ones hidden from Google or naming another page as their main version), and the listed legal pages.
 */
export const toSitemapEntries = ({ homeTrekSlug, pages, treks, blogs, seoOverrides }: SitemapSource): SitemapEntry[] => {
  const pageRow = (slug: string) => pages.find((row) => row.slug === slug);
  const datesOf = (slug: string, modifiedAt?: string) => {
    const row = pageRow(slug);
    return row ? toPageDates(row.published_at, modifiedAt ?? row.updated_at)?.modified : undefined;
  };

  const homeRow = pageRow("home");
  const homeTrek = treks.find((trek) => trek.slug === homeTrekSlug);
  const home: SitemapEntry = { path: ROUTES.home, modified: homeRow ? datesOf("home", latestOf(homeRow.updated_at, homeTrek?.updated_at)) : undefined };
  const fixed = FIXED_PAGES.map((page) => ({ path: page.path, modified: datesOf(page.slug) }));

  const content = [
    ...treks.filter((trek) => trek.has_page && trek.slug !== homeTrekSlug).map((trek) => ({ path: pagePath(trek.slug), modified: trek.updated_at })),
    ...blogs.map((blog) => ({ path: pagePath(blog.slug), modified: blog.updated_on ?? blog.published_on })),
  ];
  const { hidden, canonicals } = toPageSeoOverrides(seoOverrides, new Set([home.path, ...fixed.map((page) => page.path), ...content.map((page) => page.path)]));
  const listed = content.filter((page) => !hidden.has(page.path) && !canonicals.has(page.path));

  const legal = LISTED_LEGAL_PAGES.map((page) => {
    const row = pageRow(page.slug);
    return { path: page.path, modified: row ? toPageDates(row.published_at, lastUpdatedOf(row.content) || row.updated_at)?.modified : undefined };
  });

  // The Treks and booking pages have no row in Pages: they are listed undated.
  return [home, ...fixed, { path: ROUTES.treks }, { path: ROUTES.book }, ...listed, ...legal];
};
