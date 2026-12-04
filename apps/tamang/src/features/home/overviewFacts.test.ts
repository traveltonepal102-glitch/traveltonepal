import { describe, expect, it } from "vitest";

import { toOverviewFacts } from "./overviewFacts";
import type { OverviewValues } from "./overviewFacts";

const values: OverviewValues = {
  duration: "7 days (Kathmandu return)",
  highestPoint: "3,165 m (Nagthali)",
  difficulty: "Easy (grade 2 of 5)",
  bestSeason: "Mar–May, Oct–Nov",
  stay: "Homestays and lodges",
  startFinish: "Syabrubesi",
  walking: "5–6 hours",
  distance: "",
  transport: "Jeep",
  guideRatio: "",
};

describe("toOverviewFacts", () => {
  it("shows the design's six in its order", () => {
    expect(toOverviewFacts(values, "en").map((fact) => fact.label)).toEqual(["Duration", "Highest point", "Difficulty", "Best months", "Nights", "Start and end"]);
  });

  it("leaves a blank one out and fills its place with the next fact typed", () => {
    expect(toOverviewFacts({ ...values, stay: " ", bestSeason: "" }, "en").map((fact) => fact.value)).toEqual([
      "7 days (Kathmandu return)",
      "3,165 m (Nagthali)",
      "Easy (grade 2 of 5)",
      "Syabrubesi",
      "5–6 hours",
      "Jeep",
    ]);
  });

  it("shows fewer when fewer are typed", () => {
    const blank = Object.fromEntries(Object.keys(values).map((key) => [key, ""])) as OverviewValues;
    expect(toOverviewFacts({ ...blank, duration: "7 days" }, "en")).toEqual([{ label: "Duration", value: "7 days" }]);
  });
});
