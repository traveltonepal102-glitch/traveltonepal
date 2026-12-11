import { describe, expect, it } from "vitest";

import { postalAddressOf } from "./postalAddress";

describe("the office address in structured data", () => {
  it("splits the street, the town and the country", () => {
    expect(postalAddressOf("Jhochhen Tole, Basantapur, Kathmandu, Nepal")).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Jhochhen Tole, Basantapur",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    });
  });

  it("takes a postal code typed with the town", () => {
    expect(postalAddressOf("Thamel, Kathmandu 44600, Nepal")).toMatchObject({ streetAddress: "Thamel", addressLocality: "Kathmandu", postalCode: "44600" });
    expect(postalAddressOf("Thamel, 44600 Kathmandu, Nepal")).toMatchObject({ addressLocality: "Kathmandu", postalCode: "44600" });
  });

  it("keeps a town alone, assumes Nepal when no country is typed, and leaves out a blank address", () => {
    expect(postalAddressOf("Kathmandu, Nepal")).toEqual({ "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" });
    expect(postalAddressOf("Kalanki, Kathmandu")).toEqual({ "@type": "PostalAddress", streetAddress: "Kalanki", addressLocality: "Kathmandu", addressCountry: "NP" });
    expect(postalAddressOf("  ")).toBeUndefined();
    expect(postalAddressOf("Nepal")).toBeUndefined();
  });
});
