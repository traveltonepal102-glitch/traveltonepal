import { describe, expect, it } from "vitest";

import { bookingJsonLd } from "./bookingJsonLd";

describe("the booking page's structured data", () => {
  it("is a WebPage with its breadcrumb, linked by ids, at the German address in German", () => {
    const [page, breadcrumb] = bookingJsonLd("de")["@graph"];
    expect(page).toMatchObject({
      "@type": "WebPage",
      "@id": expect.stringMatching(/\/de\/buchen\/#webpage$/),
      inLanguage: "de",
      breadcrumb: { "@id": expect.stringMatching(/\/de\/buchen\/#breadcrumb$/) },
    });
    expect(breadcrumb).toMatchObject({ "@type": "BreadcrumbList", itemListElement: [{ name: "Startseite", item: expect.stringMatching(/\/de\/$/) }, { name: "Buchen" }] });
  });

  it("is Home → Book on the English page", () => {
    const [page, breadcrumb] = bookingJsonLd("en")["@graph"];
    expect(page).toMatchObject({ url: expect.stringMatching(/[^e]\/book\/$/), inLanguage: "en" });
    expect(breadcrumb).toMatchObject({ itemListElement: [{ name: "Home" }, { name: "Book" }] });
  });
});
