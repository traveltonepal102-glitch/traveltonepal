import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { absoluteUrl } from "./site";

/**
 * The ids of a page's own structured-data nodes ("{page URL}#webpage", "#breadcrumb", "#trip", "#article"), so the
 * nodes refer to each other and the blocks marketing adds in the admin's Structured data can attach to them.
 */
export const pageNodeIds = (path: string) => {
  const url = absoluteUrl(path);
  return { url, webpage: `${url}#webpage`, breadcrumb: `${url}#breadcrumb`, trip: `${url}#trip`, article: `${url}#article` };
};

/** The website's node (WebSite), which marketing adds in the admin; every page is part of it, in every language. */
export const websiteId = () => absoluteUrl("/#website");

export const nodeRef = (id: string) => ({ "@id": id });

type Crumb = { name: string; path: string };

/** The page's breadcrumb, under its own id; each step at its full address. */
export const breadcrumbJsonLd = (path: string, crumbs: readonly Crumb[]) => ({
  "@type": "BreadcrumbList",
  "@id": pageNodeIds(path).breadcrumb,
  itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: absoluteUrl(crumb.path) })),
});

type WebPageInput = {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  language: SiteLanguage;
  /** The page also sends `breadcrumbJsonLd` for the same path. */
  hasBreadcrumb?: boolean;
  /** What the page is about: a reference ("#trip", "#article", the company) or a node of its own (a list). */
  mainEntity?: object;
  /** The node's other properties (name, description, dates). */
  details?: object;
};

/** The page's own node: its id, address, language, the website it is part of, its breadcrumb and main entity. */
export const webPageJsonLd = ({ type = "WebPage", path, language, hasBreadcrumb = false, mainEntity, details }: WebPageInput) => {
  const ids = pageNodeIds(path);
  return {
    "@type": type,
    "@id": ids.webpage,
    url: ids.url,
    ...details,
    inLanguage: language,
    isPartOf: nodeRef(websiteId()),
    ...(hasBreadcrumb ? { breadcrumb: nodeRef(ids.breadcrumb) } : {}),
    ...(mainEntity ? { mainEntity } : {}),
  };
};
