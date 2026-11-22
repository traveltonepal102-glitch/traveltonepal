import { describe, expect, it } from "vitest";

import { isCurrentPage } from "./isCurrentPage";

describe("isCurrentPage", () => {
  it("marks the page itself and the pages under it", () => {
    expect(isCurrentPage("/blogs", "/blogs")).toBe(true);
    expect(isCurrentPage("/blogs/page/2", "/blogs")).toBe(true);
  });

  it("does not mark a page that only starts with the same letters", () => {
    expect(isCurrentPage("/blogs-old", "/blogs")).toBe(false);
    expect(isCurrentPage("/about", "/blogs")).toBe(false);
  });

  it("marks home only on the home page", () => {
    expect(isCurrentPage("/", "/")).toBe(true);
    expect(isCurrentPage("/poon-hill-trek", "/")).toBe(false);
  });

  it("marks nothing before the address is known", () => {
    expect(isCurrentPage(null, "/about")).toBe(false);
  });
});
