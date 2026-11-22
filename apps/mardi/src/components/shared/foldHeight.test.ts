import { describe, expect, it } from "vitest";

import { foldHeight } from "./foldHeight";

describe("foldHeight", () => {
  it("ends on the last whole line inside the height", () => {
    // Four lines of 28px, a 14px gap, then the next paragraph's lines.
    expect(foldHeight([28, 56, 84, 112, 154, 182], 168)).toBe(154);
  });

  it("keeps a line that ends exactly at the height", () => {
    expect(foldHeight([28, 56, 84], 84)).toBe(84);
  });

  it("falls back to the height when no line fits in it", () => {
    expect(foldHeight([200], 168)).toBe(168);
    expect(foldHeight([], 168)).toBe(168);
  });
});
