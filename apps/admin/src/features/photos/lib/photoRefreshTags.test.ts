import { WEBSITE_CACHE_TAGS } from "@ttn/config/websiteCache";
import { describe, expect, it } from "vitest";

import { PHOTO_USE_KINDS } from "../types";
import { photoRefreshTags } from "./photoRefreshTags";

describe("photoRefreshTags", () => {
  it("refreshes nothing for a photo nothing uses", () => {
    expect(photoRefreshTags([])).toEqual([]);
  });

  it("refreshes only the tags of the places that use the photo, each once", () => {
    expect(photoRefreshTags([{ kind: "trek" }, { kind: "trek" }, { kind: "review" }])).toEqual([WEBSITE_CACHE_TAGS.treks, WEBSITE_CACHE_TAGS.reviews]);
  });

  it("refreshes an author's guides and About, as saving the author does", () => {
    expect(photoRefreshTags([{ kind: "author" }])).toEqual([WEBSITE_CACHE_TAGS.travelGuides, WEBSITE_CACHE_TAGS.pages]);
  });

  it("knows a tag for every kind of use", () => {
    for (const kind of PHOTO_USE_KINDS) expect(photoRefreshTags([{ kind }]).length).toBeGreaterThan(0);
  });
});
