import type { SitePageKey } from "@ttn/config/sitePagePaths";
import type { SiteLanguage } from "@ttn/config/siteLanguage";

import type { createSiteClient } from "../siteClient";
import type { SiteRoutes } from "./siteRoutes";

/** Which language each page exists in: published rows only, of the languages the website offers. */
export type PageVersions = {
  /** The website's languages, the main one first. */
  languages: readonly SiteLanguage[];
  homeTrekSlug: string | null;
  /** A fixed page's row slug (Pages) → the languages it is published in. */
  pages: Readonly<Record<string, readonly SiteLanguage[]>>;
  /** A trek's or guide's main slug → its address in each language it is published in. */
  treks: Readonly<Record<string, Partial<Record<SiteLanguage, string>>>>;
  guides: Readonly<Record<string, Partial<Record<SiteLanguage, string>>>>;
};

type FixedRoute = Exclude<SitePageKey, "blogs">;

/** A page, named the same way in every language. "list": a page of the website's own with no row in Pages. */
export type PageRef =
  | { kind: "home" }
  | { kind: "page"; slug: string; route: FixedRoute }
  | { kind: "blogs"; page: number }
  | { kind: "list"; route: string }
  | { kind: "trek" | "guide"; mainSlug: string };

const FIXED_ROUTES: readonly FixedRoute[] = ["about", "contact", "terms", "privacy", "impressum", "cookies"];

/** Only an address on this website: a path, never "//other.site" (which a browser would follow to another website). */
const ownPath = (path: string) => (path.startsWith("/") && !path.startsWith("//") ? path : "/");

/** The page versions' rules, bound to a website's addresses. */
export const createPageVersions = (routes: SiteRoutes) => {
  /**
   * The page's address in each language it exists in. Home: for visitors once its top is published in the language (the
   * main trek's text not translated yet shows in the main language), for Google (`forGoogle`, hreflang) once its main
   * trek is too. A fixed page or the blog list: its row published in it. A trek or guide: its text published in it. The
   * website's own pages without a row ("list") exist in every language it offers.
   */
  const versionPaths = (versions: PageVersions, ref: PageRef, { forGoogle = true }: { forGoogle?: boolean } = {}): Partial<Record<SiteLanguage, string>> => {
    const pairs = versions.languages.flatMap((language): [SiteLanguage, string][] => {
      const has = (slug: string) => versions.pages[slug]?.includes(language);
      const addresses: Record<string, string> = routes.routesOf(language);
      switch (ref.kind) {
        case "home": {
          const trek = versions.homeTrekSlug ? versions.treks[versions.homeTrekSlug]?.[language] : undefined;
          return has("home") && (trek || !forGoogle) ? [[language, addresses.home]] : [];
        }
        case "page":
          return has(ref.slug) ? [[language, addresses[ref.route]]] : [];
        case "blogs":
          return has("travel-guides") ? [[language, routes.blogsPagePath(ref.page, language)]] : [];
        case "list":
          return addresses[ref.route] ? [[language, addresses[ref.route]]] : [];
        default: {
          const slug = (ref.kind === "trek" ? versions.treks : versions.guides)[ref.mainSlug]?.[language];
          return slug ? [[language, routes.pagePath(slug, language)]] : [];
        }
      }
    });
    return Object.fromEntries(pairs);
  };

  /** Every page the website has, for finding a page by one of its addresses (the language switch). */
  const allPageRefs = (versions: PageVersions): PageRef[] => [
    { kind: "home" },
    ...FIXED_ROUTES.map((route): PageRef => ({ kind: "page", slug: route, route })),
    { kind: "blogs", page: 1 },
    ...routes.extraKeys.map((route): PageRef => ({ kind: "list", route })),
    ...Object.keys(versions.treks).map((mainSlug): PageRef => ({ kind: "trek", mainSlug })),
    ...Object.keys(versions.guides).map((mainSlug): PageRef => ({ kind: "guide", mainSlug })),
  ];

  /**
   * Where the language switch leads from `fromPath`: the same page in `language`, else that language's home; while the
   * language has no home yet (nothing published in it), the page the visitor is on.
   */
  const switchTarget = (versions: PageVersions, fromPath: string, language: SiteLanguage): string => {
    // A later page of the blog list ("/blogs/page/2", "/de/blog/seite/2") is found by its number.
    const listPage = Number(/\/(\d+)\/?$/.exec(fromPath)?.[1]);
    const refs = [...allPageRefs(versions), ...(listPage > 1 ? [{ kind: "blogs", page: listPage } as const] : [])];
    const visit = { forGoogle: false };
    // "/about" and "/about/" are the same page here (a website's addresses may end with "/").
    const samePath = (path: string) => (path.replace(/\/$/, "") || "/") === (fromPath.replace(/\/$/, "") || "/");
    const ref = refs.find((item) => Object.values(versionPaths(versions, item, visit)).some(samePath));
    const target = ref && versionPaths(versions, ref, visit)[language];
    if (target) return target;
    return versionPaths(versions, { kind: "home" }, visit)[language] ?? ownPath(fromPath);
  };

  /** The offered languages a visitor can switch to now: those whose Home exists (its top published in it). */
  const readyLanguages = (versions: PageVersions) => {
    const homes = versionPaths(versions, { kind: "home" }, { forGoogle: false });
    return versions.languages.filter((language) => homes[language]);
  };

  return { versionPaths, allPageRefs, switchTarget, readyLanguages };
};

type Versioned = { main_slug: string; slug: string; locale: SiteLanguage };

const byMainSlug = (rows: readonly Versioned[]) => {
  const versions: Record<string, Partial<Record<SiteLanguage, string>>> = {};
  for (const row of rows) versions[row.main_slug] = { ...versions[row.main_slug], [row.locale]: row.slug };
  return versions;
};

const rowsOf = <Row>({ data, error }: { data: Row | null; error: { message: string } | null }, what: string): Row => {
  if (error || data === null) throw new Error(`Could not load ${what}: ${error?.message ?? "nothing found"}`);
  return data;
};

/**
 * Which language every page of the website asking exists in, read from the database (the website caches it under its
 * shared tags: a page published in one language changes the others' hreflang links too). `codeLanguages`: the languages
 * the website's code shows; one the admin turned on but the code doesn't show is left out. Throws on a database error.
 */
export const readPageVersions = async (client: ReturnType<typeof createSiteClient>, main: SiteLanguage, codeLanguages: readonly SiteLanguage[]): Promise<PageVersions> => {
  const [site, pages, treks, guides] = await Promise.all([
    client.from("web_site").select("home_trek_slug, languages").single(),
    client.from("web_site_pages").select("slug, locale"),
    client.from("web_treks").select("slug, main_slug, locale, has_page"),
    client.from("web_travel_guides").select("slug, main_slug, locale"),
  ]);
  const siteRow = rowsOf(site, "the website");
  const languages: SiteLanguage[] = [main, ...(siteRow.languages ?? []).filter((language) => language !== main && codeLanguages.includes(language))];
  const offered = <Row extends { locale: SiteLanguage }>(rows: readonly Row[]) => rows.filter((row) => languages.includes(row.locale));

  const pageLanguages: Record<string, SiteLanguage[]> = {};
  for (const row of offered(rowsOf(pages, "the pages"))) pageLanguages[row.slug] = [...(pageLanguages[row.slug] ?? []), row.locale];

  return {
    languages,
    homeTrekSlug: siteRow.home_trek_slug,
    pages: pageLanguages,
    // The main trek's page is Home, whatever has_page says; the others only with a page.
    treks: byMainSlug(offered(rowsOf(treks, "the treks")).filter((row) => row.has_page || row.main_slug === siteRow.home_trek_slug)),
    guides: byMainSlug(offered(rowsOf(guides, "the travel guides"))),
  };
};
