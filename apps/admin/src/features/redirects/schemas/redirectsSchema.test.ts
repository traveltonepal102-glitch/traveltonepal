import { describe, expect, it } from "vitest";

import { toFieldErrors } from "@/lib/forms/fieldErrors";

import { redirectsSchema } from "./redirectsSchema";

const WEBSITE = "https://treklangtang.com";

const check = (redirects: { fromPath: string; toPath: string; isPermanent?: string }[]) =>
  redirectsSchema(WEBSITE).safeParse({ redirects: redirects.map((redirect) => ({ isPermanent: "permanent", ...redirect })) });

const errorsOf = (redirects: Parameters<typeof check>[0]) => {
  const result = check(redirects);
  return result.success ? {} : toFieldErrors(result.error);
};

describe("redirectsSchema", () => {
  it("keeps old addresses as the websites look them up, and the website's own targets as paths", () => {
    const result = check([
      { fromPath: "https://treklangtang.com/Home-Page/", toPath: "https://www.treklangtang.com/treks" },
      { fromPath: "/old-offer", toPath: "https://traveltonepal.com/", isPermanent: "temporary" },
    ]);
    expect(result.data).toEqual({
      redirects: [
        { fromPath: "/home-page", toPath: "/treks", isPermanent: true },
        { fromPath: "/old-offer", toPath: "https://traveltonepal.com/", isPermanent: false },
      ],
    });
  });

  it("refuses the home page, empty fields and targets that aren't a path or https://", () => {
    expect(errorsOf([{ fromPath: "/", toPath: "/treks" }])["redirects.0.fromPath"]).toMatch(/home page/);
    expect(errorsOf([{ fromPath: "", toPath: "" }])).toMatchObject({ "redirects.0.fromPath": expect.any(String), "redirects.0.toPath": expect.any(String) });
    expect(errorsOf([{ fromPath: "/a", toPath: "treks" }])["redirects.0.toPath"]).toMatch(/Start with/);
    expect(errorsOf([{ fromPath: "/a", toPath: "http://example.com" }])["redirects.0.toPath"]).toMatch(/https/);
    expect(errorsOf([{ fromPath: "/a", toPath: "//evil.com" }])["redirects.0.toPath"]).toMatch(/Start with/);
  });

  it("refuses the same old address twice, an address to itself and a circle", () => {
    expect(errorsOf([{ fromPath: "/a", toPath: "/treks" }, { fromPath: "/A/", toPath: "/blogs" }])["redirects.1.fromPath"]).toMatch(/redirect 1/);
    expect(errorsOf([{ fromPath: "/a", toPath: "/A/" }])["redirects.0.toPath"]).toMatch(/itself/);
    expect(errorsOf([{ fromPath: "/a", toPath: "/b" }, { fromPath: "/b", toPath: "/a" }])["redirects.0.toPath"]).toMatch(/circles/);
  });

  it("takes a chain (the websites follow it in one step)", () => {
    expect(check([{ fromPath: "/a", toPath: "/b" }, { fromPath: "/b", toPath: "/treks" }]).success).toBe(true);
  });
});
