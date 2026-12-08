import { describe, expect, it } from "vitest";

import { WEBSITE_LANGUAGES } from "./languages";
import { blogsPagePath, pagePath, routesOf } from "./routes";

describe("the website's addresses", () => {
  it("is built in English and German, English first", () => {
    expect(WEBSITE_LANGUAGES).toEqual(["en", "de"]);
  });

  it("keeps English at plain addresses", () => {
    expect(routesOf("en")).toMatchObject({ home: "/", about: "/about", contact: "/contact", blogs: "/blogs", terms: "/terms", privacy: "/privacy" });
    expect(pagePath("kanchenjunga-trek-planning-guide", "en")).toBe("/kanchenjunga-trek-planning-guide");
    expect(blogsPagePath(2, "en")).toBe("/blogs/page/2");
  });

  it("puts German under /de with German addresses", () => {
    expect(routesOf("de")).toMatchObject({ home: "/de", about: "/de/ueber-uns", contact: "/de/kontakt", blogs: "/de/blog", terms: "/de/agb", privacy: "/de/datenschutz", impressum: "/de/impressum", cookies: "/de/cookies" });
    expect(pagePath("kanchenjunga-trek-planungshilfe", "de")).toBe("/de/kanchenjunga-trek-planungshilfe");
    expect(blogsPagePath(2, "de")).toBe("/de/blog/seite/2");
  });
});
