import { describe, expect, it, vi } from "vitest";

import { languageNextConfig } from "@ttn/site-data/i18n/siteRoutes";

// This website's code with English beside German (as once Sites offers it).
vi.mock("@ttn/config/sites", async (importOriginal) => ({ ...(await importOriginal<object>()), SITE_CODE_LANGUAGES: { everest: ["de", "en"] } }));

const { SITE_ROUTES, blogsPagePath, pagePath, routesOf } = await import("./routes");

describe("this website's addresses", () => {
  it("keeps German's addresses without a prefix and gives English its own words under /en", () => {
    expect(routesOf("de")).toMatchObject({ home: "/", about: "/ueber-uns", contact: "/kontakt", blogs: "/blog", terms: "/agb", privacy: "/datenschutz", impressum: "/impressum", cookies: "/cookies" });
    expect(routesOf("en")).toMatchObject({ home: "/en", about: "/en/about", contact: "/en/contact", blogs: "/en/blogs", terms: "/en/terms", privacy: "/en/privacy", impressum: "/en/impressum", cookies: "/en/cookies" });
    expect(blogsPagePath(2)).toBe("/blog/seite/2");
    expect(blogsPagePath(2, "en")).toBe("/en/blogs/page/2");
    expect(pagePath("gokyo-seen-trek")).toBe("/gokyo-seen-trek");
    expect(pagePath("gokyo-lakes-trek", "en")).toBe("/en/gokyo-lakes-trek");
    expect(routesOf("de").newsletterConfirmed).toBe("/newsletter/bestaetigt");
    expect(routesOf("en").newsletterConfirmed).toBe("/en/newsletter/confirmed");
  });
});

describe("next.config's language rules", () => {
  const { redirects, rewrites } = languageNextConfig(SITE_ROUTES);

  it("serves German's plain addresses from the German routes and moves /de/… to them", () => {
    expect(rewrites).toContainEqual({ source: "/", destination: "/de" });
    expect(rewrites.at(-1)).toEqual({ source: "/:path((?!en$|en/).+)", destination: "/de/:path" });
    expect(redirects).toContainEqual({ source: "/de", destination: "/", permanent: true });
    expect(redirects).toContainEqual({ source: "/de/:path*", destination: "/:path*", permanent: true });
  });

  it("serves English words from the routes named in German, and moves the German-named English addresses to them", () => {
    expect(rewrites).toEqual(
      expect.arrayContaining([
        { source: "/en/about", destination: "/en/ueber-uns" },
        { source: "/en/contact", destination: "/en/kontakt" },
        { source: "/en/blogs", destination: "/en/blog" },
        { source: "/en/blogs/page/:page", destination: "/en/blog/seite/:page" },
        { source: "/en/terms", destination: "/en/agb" },
        { source: "/en/privacy", destination: "/en/datenschutz" },
        { source: "/en/newsletter/confirmed", destination: "/en/newsletter/bestaetigt" },
      ]),
    );
    expect(redirects).toEqual(expect.arrayContaining([{ source: "/en/ueber-uns", destination: "/en/about", permanent: true }, { source: "/en/blog/seite/:page", destination: "/en/blogs/page/:page", permanent: true }]));
    // Impressum and Cookies have the same address in both languages.
    expect(rewrites.some((rule) => rule.source === "/en/impressum" || rule.source === "/en/cookies")).toBe(false);
  });
});
