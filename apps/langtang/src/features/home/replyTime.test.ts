import { describe, expect, it } from "vitest";

import { replyTimeText } from "./replyTime";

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
