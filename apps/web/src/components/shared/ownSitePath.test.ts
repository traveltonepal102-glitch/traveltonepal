import { toOwnSitePath } from "@ttn/ui/lib/richText";
import { describe, expect, it } from "vitest";

const SITE = "https://manaslu-trek.com";

describe("toOwnSitePath (links typed with the website's own whole address)", () => {
  it("keeps the path, query and fragment, so the link opens inside the website", () => {
    expect(toOwnSitePath("https://manaslu-trek.com/manaslu-tsum-valley-trek", SITE)).toBe("/manaslu-tsum-valley-trek");
    expect(toOwnSitePath("https://manaslu-trek.com/", SITE)).toBe("/");
    expect(toOwnSitePath("https://manaslu-trek.com/blogs?q=permit#top", SITE)).toBe("/blogs?q=permit#top");
  });

  it("knows the address with or without www, over http or https, in any case", () => {
    expect(toOwnSitePath("http://www.Manaslu-Trek.com/about", SITE)).toBe("/about");
    expect(toOwnSitePath("https://manaslu-trek.com/about", "https://www.manaslu-trek.com/")).toBe("/about");
  });

  it("leaves other websites, other ports, email, paths and bad addresses as they are", () => {
    expect(toOwnSitePath("https://traveltonepal.com/about", SITE)).toBe("https://traveltonepal.com/about");
    expect(toOwnSitePath("https://manaslu-trek.com.evil.example/about", SITE)).toBe("https://manaslu-trek.com.evil.example/about");
    expect(toOwnSitePath("https://manaslu-trek.com:8080/about", SITE)).toBe("https://manaslu-trek.com:8080/about");
    expect(toOwnSitePath("mailto:inquiry@manaslu-trek.com", SITE)).toBe("mailto:inquiry@manaslu-trek.com");
    expect(toOwnSitePath("/about", SITE)).toBe("/about");
    expect(toOwnSitePath("https://", SITE)).toBe("https://");
  });

  it("changes nothing without the website's address (development)", () => {
    expect(toOwnSitePath("https://manaslu-trek.com/about", undefined)).toBe("https://manaslu-trek.com/about");
  });
});
