import type { SiteLanguage } from "@ttn/config/siteLanguage";
import type { SitePageSlug, WebPageSeoOverrideRow, WebSitePageRow, WebTravelGuideRow, WebTrekRow } from "@ttn/site-data/database.types";
import { withLanguageAlternates } from "@ttn/site-data/i18n/languageLinks";
import type { LanguageEntry } from "@ttn/site-data/i18n/languageLinks";
import { latestOf, toPageDates } from "@ttn/site-data/pageDates";

import { LEGAL_PAGES } from "@/features/legal/legalPages";
import { toPageSeoOverrides } from "@/features/site-pages/pageSeoOverrides";
import { pagePath, routesOf } from "@/lib/routes";

/** The fixed pages the sitemap lists, by their row in the admin's Pages and their route. */
const FIXED_PAGES = [
  { slug: "about", route: "about" },
  { slug: "contact", route: "contact" },
  { slug: "travel-guides", route: "blogs" },
] as const;

const LISTED_LEGAL_PAGES = LEGAL_PAGES.filter((page) => page.isListed);

/** The fixed pages' rows the sitemap reads: Home, the pages above and the listed legal pages. */
export const SITEMAP_PAGE_SLUGS: readonly SitePageSlug[] = ["home", ...FIXED_PAGES.map((page) => page.slug), ...LISTED_LEGAL_PAGES.map((page) => page.slug)];

/** What the sitemap is made of, read straight from the database (sitemapSource.ts): every language's rows. */
export type SitemapSource = {
  homeTrekSlug: string | null;
  /** The languages the website offers, the main one first (web_site.languages). */
  languages: readonly SiteLanguage[];
  pages: readonly Pick<WebSitePageRow, "slug" | "locale" | "published_at" | "updated_at" | "content">[];
  treks: readonly Pick<WebTrekRow, "slug" | "main_slug" | "locale" | "updated_at" | "has_page">[];
  blogs: readonly Pick<WebTravelGuideRow, "slug" | "main_slug" | "locale" | "published_on" | "updated_on">[];
  seoOverrides: readonly WebPageSeoOverrideRow[];
};

/** A page Google may list; `alternates`: the same page in each language it exists in (hreflang), itself included. */
export type SitemapEntry = { path: string; modified?: string; alternates?: Partial<Record<SiteLanguage, string>> };

/** An entry before its versions are joined: `key` names the page the same way in every language. */

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** A legal page's "Last updated" day (Pages › Legal), as its page dates it; "" when none is set. */
const lastUpdatedOf = (content: unknown) => {
  const value = content && typeof content === "object" && "lastUpdated" in content ? content.lastUpdated : "";
  return typeof value === "string" && DAY.test(value) ? value : "";
};

/**
 * One language's pages Google may list, each dated as its page dates itself: Home (its top or its main trek, whichever
 * was saved last; the main trek's own address redirects to it), About, Contact, Blogs, Treks, Book, the other treks with
 * a page and the blogs (less the ones hidden from Google or naming another page as their main version), and the listed
 * legal pages. A page with a row (Home, the fixed pages, treks, blogs) is listed only in a language it is published in;
 * the Treks and booking pages, which have none, in every language the website offers.
 */
const languageEntries = ({ homeTrekSlug, pages, treks, blogs, seoOverrides }: SitemapSource, language: SiteLanguage): LanguageEntry[] => {
  const routes = routesOf(language);
  const inLanguage = <Row extends { locale: string }>(rows: readonly Row[]) => rows.filter((row) => row.locale === language);
  const ownPages = inLanguage(pages);
  const ownTreks = inLanguage(treks);
  const pageRow = (slug: string) => ownPages.find((row) => row.slug === slug);
  const datesOf = (slug: string, modifiedAt?: string) => {
    const row = pageRow(slug);
    return row ? toPageDates(row.published_at, modifiedAt ?? row.updated_at)?.modified : undefined;
  };
  const entry = (key: string, path: string, modified?: string): LanguageEntry => ({ key, language, path, modified });

  const homeRow = pageRow("home");
  const homeTrek = ownTreks.find((trek) => trek.main_slug === homeTrekSlug);
  const home = homeRow && homeTrek ? [entry("home", routes.home, datesOf("home", latestOf(homeRow.updated_at, homeTrek.updated_at)))] : [];
  const fixed = FIXED_PAGES.flatMap((page) => (pageRow(page.slug) ? [entry(`page:${page.slug}`, routes[page.route], datesOf(page.slug))] : []));

  const content = [
    ...ownTreks.filter((trek) => trek.has_page && trek.main_slug !== homeTrekSlug).map((trek) => entry(`trek:${trek.main_slug}`, pagePath(trek.slug, language), trek.updated_at)),
    ...inLanguage(blogs).map((blog) => entry(`guide:${blog.main_slug}`, pagePath(blog.slug, language), blog.updated_on ?? blog.published_on)),
  ];
  const { hidden, canonicals } = toPageSeoOverrides(
    inLanguage(seoOverrides),
    new Set([...home, ...fixed, ...content].map((page) => page.path)),
  );
  const listed = content.filter((page) => !hidden.has(page.path) && !canonicals.has(page.path));

  const legal = LISTED_LEGAL_PAGES.flatMap((page) => {
    const row = pageRow(page.slug);
    return row ? [entry(`page:${page.slug}`, routes[page.slug], toPageDates(row.published_at, lastUpdatedOf(row.content) || row.updated_at)?.modified)] : [];
  });

  // The Treks and booking pages have no row in Pages: they are listed undated.
  return [...home, ...fixed, entry("treks", routes.treks), entry("book", routes.book), ...listed, ...legal];
};

/**
 * The sitemap: every offered language's pages (the main language's first), each with its versions in the other
 * languages as hreflang alternates when it has any (Google asks for each version to list all of them, itself too).
 */
export const toSitemapEntries = (source: SitemapSource): SitemapEntry[] =>
  withLanguageAlternates(source.languages.flatMap((language) => languageEntries(source, language)));
