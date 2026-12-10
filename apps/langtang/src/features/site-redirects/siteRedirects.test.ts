import { redirectPathKey } from "@ttn/config/redirectPaths";
import type { WebSiteRedirectRow } from "@ttn/site-data/database.types";
import { findSiteRedirect } from "@ttn/site-data/siteRedirects";
import { describe, expect, it } from "vitest";

const row = (from_path: string, to_path: string, is_permanent = true): WebSiteRedirectRow => ({ from_path, to_path, is_permanent });

/** The shared lookup of admin › Redirects (@ttn/site-data/siteRedirects), checked here as the packages have no tests of their own. */
describe("findSiteRedirect", () => {
  const rows = [row("/home-page", "/treks"), row("/trips/old-trek", "https://traveltonepal.com/treks", false), row("/de/alte-seite", "/de/blog")];

  it("finds the visited address however it is written", () => {
    expect(findSiteRedirect(rows, "/home-page")).toEqual({ toPath: "/treks", isPermanent: true });
    expect(findSiteRedirect(rows, "/Home-Page/")).toEqual({ toPath: "/treks", isPermanent: true });
    expect(findSiteRedirect(rows, "/home%2Dpage")).toEqual({ toPath: "/treks", isPermanent: true });
    expect(findSiteRedirect(rows, "/trips/old-trek")).toEqual({ toPath: "https://traveltonepal.com/treks", isPermanent: false });
    expect(findSiteRedirect(rows, "/de/alte-seite")).toEqual({ toPath: "/de/blog", isPermanent: true });
  });

  it("finds nothing for another address or the home page", () => {
    expect(findSiteRedirect(rows, "/alte-seite")).toBeNull();
    expect(findSiteRedirect([row("/", "/treks")], "/")).toBeNull();
  });

  it("follows a chain to its end in one step, permanent only when every step is", () => {
    const chain = [row("/a", "/b"), row("/b", "/c", false), row("/c", "/treks")];
    expect(findSiteRedirect(chain, "/a")).toEqual({ toPath: "/treks", isPermanent: false });
    expect(findSiteRedirect(chain, "/c")).toEqual({ toPath: "/treks", isPermanent: true });
  });

  it("ignores a circle and a target the database wouldn't take", () => {
    expect(findSiteRedirect([row("/a", "/b"), row("/b", "/a")], "/a")).toBeNull();
    expect(findSiteRedirect([row("/a", "//evil.com")], "/a")).toBeNull();
    expect(findSiteRedirect([row("/a", "http://example.com")], "/a")).toBeNull();
  });
});

describe("redirectPathKey", () => {
  it("keeps the path only, decoded, lower case, without a trailing slash", () => {
    expect(redirectPathKey("/Trips/Old-Trek/?x=1#top")).toBe("/trips/old-trek");
    expect(redirectPathKey("/%C3%BCber-uns")).toBe("/über-uns");
    expect(redirectPathKey("/")).toBe("/");
    expect(redirectPathKey("/bad%")).toBe("/bad%");
  });
});
