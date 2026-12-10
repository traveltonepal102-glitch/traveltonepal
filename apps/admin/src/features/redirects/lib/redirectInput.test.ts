import { describe, expect, it } from "vitest";

import { findCircle, toOldPath, toTarget } from "./redirectInput";

describe("toOldPath", () => {
  it("keeps the path the way the websites look it up", () => {
    expect(toOldPath(" /Home-Page/ ")).toBe("/home-page");
    expect(toOldPath("home-page")).toBe("/home-page");
    expect(toOldPath("/trips/old-trek/?utm=x#top")).toBe("/trips/old-trek");
  });

  it("takes the path of a whole address, whichever website it names", () => {
    expect(toOldPath("https://treklangtang.com/home-page/")).toBe("/home-page");
    expect(toOldPath("http://www.old-site.com/Trips/Langtang?x=1")).toBe("/trips/langtang");
    expect(toOldPath("https://treklangtang.com/%C3%BCber-uns")).toBe("/über-uns");
  });

  it("gives the home page as /, and nothing for nothing", () => {
    expect(toOldPath("https://treklangtang.com")).toBe("/");
    expect(toOldPath("   ")).toBe("");
  });
});

describe("toTarget", () => {
  const WEBSITE = "https://treklangtang.com";

  it("turns the website's own whole address into its path", () => {
    expect(toTarget("https://www.treklangtang.com/treks", WEBSITE)).toBe("/treks");
    expect(toTarget("https://treklangtang.com/blogs?q=permit#top", WEBSITE)).toBe("/blogs?q=permit#top");
    expect(toTarget("https://treklangtang.com", WEBSITE)).toBe("/");
  });

  it("keeps paths and other websites as typed", () => {
    expect(toTarget(" /treks ", WEBSITE)).toBe("/treks");
    expect(toTarget("https://traveltonepal.com/treks", WEBSITE)).toBe("https://traveltonepal.com/treks");
    expect(toTarget("https://treklangtang.com/treks", null)).toBe("https://treklangtang.com/treks");
  });
});

describe("findCircle", () => {
  it("finds redirects that lead back to themselves", () => {
    const redirects = [
      { fromPath: "/a", toPath: "/treks" },
      { fromPath: "/b", toPath: "/c" },
      { fromPath: "/c", toPath: "/B/" },
    ];
    expect(findCircle(redirects)).toBe(1);
  });

  it("lets a chain without a circle through", () => {
    const redirects = [
      { fromPath: "/a", toPath: "/b" },
      { fromPath: "/b", toPath: "/c" },
      { fromPath: "/c", toPath: "https://example.com/a" },
    ];
    expect(findCircle(redirects)).toBeNull();
  });
});
