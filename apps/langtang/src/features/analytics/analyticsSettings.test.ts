import { describe, expect, it } from "vitest";

import { analyticsIdsFrom } from "./analyticsSettings";

describe("analyticsIdsFrom", () => {
  it("uses well-formed ids on the live site", () => {
    expect(analyticsIdsFrom({ googleAnalytics: " G-AB12CD34EF ", tagManager: " GTM-AB12CD34 ", isProduction: true })).toEqual({
      googleAnalytics: "G-AB12CD34EF",
      tagManager: "GTM-AB12CD34",
    });
  });

  it("takes either one alone", () => {
    expect(analyticsIdsFrom({ googleAnalytics: "G-AB12CD34EF", isProduction: true })).toEqual({ googleAnalytics: "G-AB12CD34EF", tagManager: undefined });
    expect(analyticsIdsFrom({ tagManager: "GTM-AB12CD34", isProduction: true })).toEqual({ googleAnalytics: undefined, tagManager: "GTM-AB12CD34" });
  });

  it("never reports from development", () => {
    expect(analyticsIdsFrom({ googleAnalytics: "G-AB12CD34EF", tagManager: "GTM-AB12CD34", isProduction: false })).toEqual({});
  });

  it("leaves out an id that is missing or malformed", () => {
    expect(analyticsIdsFrom({ isProduction: true })).toEqual({ googleAnalytics: undefined, tagManager: undefined });
    expect(analyticsIdsFrom({ googleAnalytics: "GTM-AB12CD34", tagManager: "G-AB12CD34EF", isProduction: true })).toEqual({
      googleAnalytics: undefined,
      tagManager: undefined,
    });
    expect(analyticsIdsFrom({ googleAnalytics: 'G-AB12"><script>', tagManager: 'GTM-AB12"><script>', isProduction: true })).toEqual({
      googleAnalytics: undefined,
      tagManager: undefined,
    });
  });
});
