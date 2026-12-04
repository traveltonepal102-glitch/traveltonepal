import { describe, expect, it } from "vitest";

import { enquiryHref } from "./enquiryLink";

describe("enquiryHref", () => {
  it("opens the Contact page with the trek, travellers and start date", () => {
    expect(enquiryHref({ trekName: "Tamang Heritage Trail", travellers: 2, startDate: "2027-04-12", language: "en" })).toBe(
      "/contact?trek=Tamang+Heritage+Trail&people=2&date=2027-04-12#enquiry",
    );
  });

  it("leaves out a date not chosen", () => {
    expect(enquiryHref({ trekName: "Tamang Heritage Trail", travellers: 1, startDate: "", language: "en" })).toBe("/contact?trek=Tamang+Heritage+Trail&people=1#enquiry");
  });
});
