import type { WebTrekReviewVideoRow } from "@ttn/site-data/database.types";
import { homeReviewVideos, reviewVideoEmbedUrl, trekReviewVideos } from "@ttn/site-data/reviewVideos";
import { describe, expect, it } from "vitest";

const BASE = "https://photos.example";

const row = (overrides: Partial<WebTrekReviewVideoRow>): WebTrekReviewVideoRow => ({
  id: "v1",
  trek_slug: "langtang-valley-trek",
  trek_has_page: true,
  trek_names: { en: "Langtang Valley Trek", de: "Langtang-Tal-Trek" },
  position: 0,
  youtube_id: "aqz-KE-bpKQ",
  video_title: "Our trek",
  reviewer_name: "Sarah",
  country: "  ",
  quote: " Easy days. ",
  show_on_home: false,
  home_position: null,
  cover_id: "photo-1",
  cover_width: 1600,
  cover_height: 900,
  cover_variant_widths: [400, 800],
  cover_file_name: "gate",
  cover_placeholder: null,
  cover_place: "Langtang village",
  cover_alt_text: null,
  cover_caption: null,
  ...overrides,
});

describe("trekReviewVideos", () => {
  it("keeps the trek's videos in page order, with the trekker's words trimmed", () => {
    const videos = trekReviewVideos([row({ id: "b", position: 1 }), row({ id: "other", trek_slug: "tamang-heritage-trek" }), row({ id: "a" })], "langtang-valley-trek", BASE, "de");
    expect(videos.map((video) => video.id)).toEqual(["a", "b"]);
    expect(videos[0]).toMatchObject({ quote: "Easy days.", country: null, trekName: "Langtang-Tal-Trek", cover: { src: `${BASE}/photo-1` } });
  });

  it("leaves out a video without a usable cover", () => {
    expect(trekReviewVideos([row({ cover_variant_widths: [] })], "langtang-valley-trek", BASE, "en")).toEqual([]);
  });

  it("names the trek in another language when it isn't in the page's", () => {
    expect(trekReviewVideos([row({ trek_names: { en: "Langtang Valley Trek" } })], "langtang-valley-trek", BASE, "de")[0]?.trekName).toBe("Langtang Valley Trek");
  });
});

describe("homeReviewVideos", () => {
  it("keeps the ones picked for the home page, in the home page's order", () => {
    const rows = [row({ id: "late", show_on_home: true, home_position: 2 }), row({ id: "off" }), row({ id: "first", show_on_home: true, home_position: 0 })];
    expect(homeReviewVideos(rows, BASE, "en").map((video) => video.id)).toEqual(["first", "late"]);
  });
});

describe("reviewVideoEmbedUrl", () => {
  it("plays in privacy-enhanced mode, muted only when it starts by itself", () => {
    expect(reviewVideoEmbedUrl("aqz-KE-bpKQ", { isMuted: true })).toBe("https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1&mute=1&playsinline=1&rel=0&enablejsapi=1");
    expect(reviewVideoEmbedUrl("aqz-KE-bpKQ", { isMuted: false })).toContain("mute=0");
  });
});
