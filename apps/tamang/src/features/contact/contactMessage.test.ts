import { describe, expect, it } from "vitest";

import { buildContactMessage, checkContactForm, contactEmailSubject } from "./contactMessage";

const filled = { name: "Anna Weber", email: "anna@example.com", phone: "+49 170 1234567", country: "Germany", topic: "Tamang Heritage Trail", startDate: "2027-04-12", group: "2 people", message: "Is it OK for a first trek?" };

describe("the contact form", () => {
  it("accepts a filled-in form and trims it", () => {
    expect(checkContactForm({ ...filled, name: "  Anna Weber  " }, "en").values?.name).toBe("Anna Weber");
  });

  it("only needs a name, an email and a message", () => {
    expect(checkContactForm({ ...filled, phone: "", country: "", topic: "", startDate: "", group: "" }, "en").errors).toBeUndefined();
  });

  it("says what is wrong with each field", () => {
    const { errors } = checkContactForm({ ...filled, name: "", email: "not-an-email", message: "Hi" }, "en");
    expect(errors?.name).toBe("Please tell us your name.");
    expect(errors?.email).toContain("name@mail.com");
    expect(errors?.message).toContain("at least 10");
    expect(errors?.phone).toBeUndefined();
  });

  it("refuses a phone number with letters and a message that is too long", () => {
    expect(checkContactForm({ ...filled, phone: "call me" }, "en").errors?.phone).toBeTruthy();
    expect(checkContactForm({ ...filled, message: "a".repeat(1001) }, "en").errors?.message).toBeTruthy();
  });
});

describe("the message", () => {
  it("has everything filled in, in words", () => {
    expect(buildContactMessage(filled, "en")).toBe(
      "Hello! I have a question about a trek.\n\nName: Anna Weber\nEmail: anna@example.com\nPhone: +49 170 1234567\nCountry: Germany\nAbout: Tamang Heritage Trail\nPreferred start date: 12 Apr 2027\nGroup: 2 people\n\nIs it OK for a first trek?",
    );
  });

  it("leaves out what is blank", () => {
    const message = buildContactMessage({ ...filled, phone: "", country: "", topic: "", startDate: "", group: "" }, "en");
    expect(message).not.toContain("Phone:");
    expect(message).not.toContain("Preferred start date:");
    expect(message).toContain("Email: anna@example.com");
  });

  it("names the person and the topic in the email's subject", () => {
    expect(contactEmailSubject(filled, "en")).toBe("Trek enquiry from Anna Weber: Tamang Heritage Trail");
    expect(contactEmailSubject({ name: "Anna", topic: "" }, "en")).toBe("Trek enquiry from Anna");
  });
});
