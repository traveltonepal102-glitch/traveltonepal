import { describe, expect, it } from "vitest";

import { readEnquiryQuery } from "./enquiryQuery";

const TOPICS = ["Tamang Heritage Trail", "Dates and prices"];
const read = (query: string) => readEnquiryQuery(new URLSearchParams(query), TOPICS, "en");

describe("readEnquiryQuery", () => {
  it("fills in the trek, the group that fits and the start date", () => {
    expect(read("trek=Tamang+Heritage+Trail&people=4&date=2027-04-12")).toEqual({ topic: "Tamang Heritage Trail", group: "3–5 people", startDate: "2027-04-12" });
    expect(read("trek=Tamang+Heritage+Trail&people=1").group).toBe("Just me");
    expect(read("trek=Tamang+Heritage+Trail&people=12").group).toBe("11+ people");
  });

  it("ignores a trek the form doesn't offer, odd numbers and days that aren't days", () => {
    expect(read("trek=Everest&people=2.5&date=2027-13-45")).toEqual({ topic: undefined, group: undefined, startDate: undefined });
    expect(read("")).toEqual({ topic: undefined, group: undefined, startDate: undefined });
  });
});

describe("readEnquiryQuery in German", () => {
  it("picks the German group choice", () => {
    expect(readEnquiryQuery(new URLSearchParams("trek=Tamang+Heritage+Trail&people=4"), TOPICS, "de").group).toBe("3–5 Personen");
    expect(readEnquiryQuery(new URLSearchParams("people=1"), TOPICS, "de").group).toBe("Nur ich");
  });
});
