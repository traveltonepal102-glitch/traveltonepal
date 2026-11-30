import { describe, expect, it } from "vitest";

import { addressOfPath, blogsPagePath, pagePath, routesOf } from "./routes";

describe("routesOf", () => {
  it("keeps the English addresses as they were", () => {
    expect(routesOf("en")).toMatchObject({ home: "/", blogs: "/blogs", about: "/about", contact: "/contact", terms: "/terms", newsletterConfirmed: "/newsletter/confirmed", review: "/review" });
    expect(blogsPagePath(2)).toBe("/blogs/page/2");
    expect(pagePath("poon-hill-trek")).toBe("/poon-hill-trek");
  });

  it("puts German under /de with German words", () => {
    expect(routesOf("de")).toMatchObject({ home: "/de", blogs: "/de/blog", about: "/de/ueber-uns", contact: "/de/kontakt", terms: "/de/agb" });
    expect(blogsPagePath(2, "de")).toBe("/de/blog/seite/2");
    expect(pagePath("poon-hill-trek", "de")).toBe("/de/poon-hill-trek");
  });
});

describe("addressOfPath", () => {
  it("turns the main language's route paths into the addresses shown", () => {
    expect(addressOfPath("/en")).toBe("/");
    expect(addressOfPath("/en/about")).toBe("/about");
    expect(addressOfPath("/en/blogs/page/2")).toBe("/blogs/page/2");
  });

  it("leaves an address already shown as it is", () => {
    expect(addressOfPath("/")).toBe("/");
    expect(addressOfPath("/about")).toBe("/about");
    expect(addressOfPath("/english-trek")).toBe("/english-trek");
  });
});
