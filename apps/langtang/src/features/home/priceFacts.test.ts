import type { MonthRating } from "@ttn/ui/lib/bestMonths";
import { describe, expect, it } from "vitest";

import { priceFacts, replyTimeText } from "./priceFacts";

const LANGTANG: MonthRating[] = ["possible", "possible", "best", "best", "best", "avoid", "avoid", "avoid", "possible", "best", "best", "best"];

describe("replyTimeText", () => {
  it("drops the verb the label already says", () => {
    expect(replyTimeText("Usually replies within a few hours")).toBe("Within a few hours");
    expect(replyTimeText("Reply within 24 hours")).toBe("Within 24 hours");
  });

  it("keeps other words as they are, and nothing as nothing", () => {
    expect(replyTimeText("Same day, Nepal time")).toBe("Same day, Nepal time");
    expect(replyTimeText("  ")).toBe("");
    expect(replyTimeText()).toBe("");
  });
});

describe("priceFacts", () => {
  it("shows the best months, the length from the start and the reply time", () => {
    expect(priceFacts({ days: 8, startFinish: "Kathmandu / Thulosyabru", ratings: LANGTANG, whatsAppReply: "Usually replies within a few hours" })).toEqual([
      { label: "Best months", value: "Mar–May, Oct–Dec" },
      { label: "Duration", value: "8 days, from Kathmandu" },
      { label: "We reply", value: "Within a few hours" },
    ]);
  });

  it("leaves out a tile with nothing to say", () => {
    expect(priceFacts({ days: 12, ratings: ["avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid", "avoid"] })).toEqual([
      { label: "Duration", value: "12 days" },
    ]);
  });
});
