import { describe, expect, it } from "vitest";

import { trekFacts } from "./trekFacts";
import type { HomeTrekCard } from "./types";

const card = { days: 12, difficulty: "Anspruchsvoll", priceFrom: 1450, currency: "EUR" } as HomeTrekCard;

describe("a trek's short facts", () => {
  it("writes the days, the difficulty and the price the German way", () => {
    expect(trekFacts(card, "de")).toBe("12 Tage · Anspruchsvoll · ab 1.450\u00a0€");
  });

  it("writes them the English way", () => {
    expect(trekFacts({ ...card, difficulty: "Challenging" }, "en")).toBe("12 days · Challenging · from €1,450");
  });

  it("leaves out what isn't known", () => {
    expect(trekFacts({ ...card, days: null, priceFrom: null }, "en")).toBe("Anspruchsvoll");
  });
});
