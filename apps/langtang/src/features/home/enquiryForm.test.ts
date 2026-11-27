import { describe, expect, it } from "vitest";

import { checkEnquiry, hasErrors } from "./enquiryForm";

describe("the enquiry form's check", () => {
  it("asks for a name and a real-looking email address", () => {
    expect(checkEnquiry({ name: " ", email: "anna@mail" })).toEqual({ name: "Please tell us your name.", email: "Please check your email, e.g. name@mail.com." });
    expect(hasErrors(checkEnquiry({ name: "A", email: "" }))).toBe(true);
  });

  it("lets a filled-in form through", () => {
    expect(checkEnquiry({ name: "Anna", email: " anna@mail.com " })).toEqual({});
    expect(hasErrors({})).toBe(false);
  });
});
