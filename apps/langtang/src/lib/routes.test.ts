import { languageNextConfig, withTrailingSlash } from "@ttn/site-data/i18n/siteRoutes";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import { describe, expect, it } from "vitest";

import { SITE_ROUTES, blogsPagePath, pagePath, routesOf, sitePath } from "./routes";

/** Whether a next.config rule's source matches an address, the way Next matches them (strict: "/a" isn't "/a/"). */
const matches = (source: string, path: string) => getPathMatch(source, { strict: true })(path) !== false;

describe("withTrailingSlash", () => {
  it("ends a page's address with / and keeps what follows it", () => {
    expect(withTrailingSlash("/about")).toBe("/about/");
    expect(withTrailingSlash("/book?trek=x&group=1")).toBe("/book/?trek=x&group=1");
    expect(withTrailingSlash("/about#team")).toBe("/about/#team");
  });

  it("leaves Home, an address already ending with /, a file and another website alone", () => {
    expect(withTrailingSlash("/")).toBe("/");
    expect(withTrailingSlash("/?x=1")).toBe("/?x=1");
    expect(withTrailingSlash("/about/")).toBe("/about/");
    expect(withTrailingSlash("/sitemap.xml")).toBe("/sitemap.xml");
    expect(withTrailingSlash("https://wa.me/123")).toBe("https://wa.me/123");
  });
});

describe("Trek Langtang's addresses (ending with /, as on the WordPress website it replaces)", () => {
  it("writes every page's address with / at the end, in each language", () => {
    expect(routesOf("en")).toMatchObject({ home: "/", about: "/about/", blogs: "/blogs/", treks: "/treks/", book: "/book/", review: "/review/" });
    expect(routesOf("de")).toMatchObject({ home: "/de/", about: "/de/ueber-uns/", blogs: "/de/blog/", book: "/de/buchen/" });
    expect(pagePath("langtang-trek-difficulty")).toBe("/langtang-trek-difficulty/");
    expect(pagePath("langtang-trek-schwierigkeit", "de")).toBe("/de/langtang-trek-schwierigkeit/");
    expect(blogsPagePath(2)).toBe("/blogs/page/2/");
    expect(blogsPagePath(2, "de")).toBe("/de/blog/seite/2/");
    expect(sitePath("/whatsapp?text=Hi")).toBe("/whatsapp/?text=Hi");
  });

  const { redirects, rewrites } = languageNextConfig(SITE_ROUTES);
  const ruleFor = <Rule extends { source: string }>(rules: readonly Rule[], path: string) => rules.find((rule) => matches(rule.source, path));

  it("moves /en/… to the plain address, / at the end included", () => {
    expect(ruleFor(redirects, "/en/")?.destination).toBe("/");
    expect(ruleFor(redirects, "/en/about/")?.destination).toBe("/:path+/");
    expect(ruleFor(redirects, "/de/about/")?.destination).toBe("/de/ueber-uns/");
    expect(ruleFor(redirects, "/de/blogs/page/2/")?.destination).toBe("/de/blog/seite/:page/");
  });

  it("serves the German words' addresses from the English-named routes", () => {
    expect(ruleFor(rewrites, "/de/ueber-uns/")?.destination).toBe("/de/about/");
    expect(ruleFor(rewrites, "/de/buchen/")?.destination).toBe("/de/book/");
    expect(ruleFor(rewrites, "/de/blog/seite/2/")?.destination).toBe("/de/blogs/page/:page/");
    expect(ruleFor(rewrites, "/langtang-trek-difficulty/")?.destination).toBe("/en/:path");
  });
});
