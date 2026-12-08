import { toSimilarTreks } from "@ttn/site-data/similarTreks";
import { describe, expect, it } from "vitest";

const card = (mainSlug: string) => ({ mainSlug });
const others = [card("valley"), card("gosaikunda"), card("helambu")];
const slugs = (treks: readonly { mainSlug: string }[]) => treks.map((trek) => trek.mainSlug);

describe("similar treks (@ttn/site-data)", () => {
  it("shows only the treks the trek picked, in the admin's order", () => {
    expect(slugs(toSimilarTreks(others, ["helambu", "valley"]))).toEqual(["helambu", "valley"]);
  });

  it("leaves out a pick the page doesn't list (its own trek, or one without a page here)", () => {
    expect(slugs(toSimilarTreks(others, ["this-trek", "gosaikunda"]))).toEqual(["gosaikunda"]);
  });

  it("shows all the others without a pick, or with none it lists", () => {
    expect(slugs(toSimilarTreks(others, []))).toEqual(["valley", "gosaikunda", "helambu"]);
    expect(slugs(toSimilarTreks(others, ["this-trek"]))).toEqual(["valley", "gosaikunda", "helambu"]);
  });
});
