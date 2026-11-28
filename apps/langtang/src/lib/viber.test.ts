import { describe, expect, it } from "vitest";

import { viberUrl } from "./viber";

describe("viberUrl", () => {
  it("opens a chat with the international number", () => {
    expect(viberUrl("9779847693070")).toBe("viber://chat?number=%2B9779847693070");
    expect(viberUrl("+977 984-769")).toBe("viber://chat?number=%2B977984769");
  });

  it("is empty without a number", () => {
    expect(viberUrl("")).toBe("");
  });
});
