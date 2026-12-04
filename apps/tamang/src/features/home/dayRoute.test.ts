import { describe, expect, it } from "vitest";

import { dayRouteOf } from "./dayRoute";

describe("dayRouteOf", () => {
  it("splits a plain day into its start and end", () => {
    expect(dayRouteOf("Syabrubesi to Gatlang")).toEqual({ from: "Syabrubesi", to: "Gatlang", via: "" });
  });

  it("drops the altitude in brackets at the end or in the middle", () => {
    expect(dayRouteOf("Syabrubesi to Gatlang (2,238 m)")).toEqual({ from: "Syabrubesi", to: "Gatlang", via: "" });
    expect(dayRouteOf("Tatopani over Nagthali (3,165 m) to Thuman")).toEqual({ from: "Tatopani", to: "Thuman", via: "over Nagthali" });
  });

  it("drops how the day travels before the first place", () => {
    expect(dayRouteOf("Drive Kathmandu to Syabrubesi")).toEqual({ from: "Kathmandu", to: "Syabrubesi", via: "" });
    expect(dayRouteOf("Drive from Syabrubesi to Kathmandu")).toEqual({ from: "Syabrubesi", to: "Kathmandu", via: "" });
  });

  it("takes a dash or an arrow between the places", () => {
    expect(dayRouteOf("Briddim – Syabrubesi")).toEqual({ from: "Briddim", to: "Syabrubesi", via: "" });
    expect(dayRouteOf("Briddim via Khanjim → Sherpagaon")).toEqual({ from: "Briddim", to: "Sherpagaon", via: "via Khanjim" });
  });

  it("keeps a title with one place, or more than one 'to', whole", () => {
    expect(dayRouteOf("Rest day in Gatlang (2,238 m)")).toEqual({ from: "Rest day in Gatlang", to: "", via: "" });
    expect(dayRouteOf("Kathmandu to Dhunche to Syabrubesi")).toEqual({ from: "Kathmandu to Dhunche to Syabrubesi", to: "", via: "" });
  });

  it("reads German titles too", () => {
    expect(dayRouteOf("Fahrt von Kathmandu nach Syabrubesi (1.503 m)")).toEqual({ from: "Kathmandu", to: "Syabrubesi", via: "" });
    expect(dayRouteOf("Tatopani über Nagthali (3.165 m) nach Thuman (2.338 m)")).toEqual({ from: "Tatopani", to: "Thuman", via: "über Nagthali" });
    expect(dayRouteOf("Ruhetag in Gatlang")).toEqual({ from: "Ruhetag in Gatlang", to: "", via: "" });
  });

  it("doesn't read 'to' inside a word", () => {
    expect(dayRouteOf("Tatopani hot springs")).toEqual({ from: "Tatopani hot springs", to: "", via: "" });
    expect(dayRouteOf("Trek to Gatlang")).toEqual({ from: "Trek to Gatlang", to: "", via: "" });
  });
});
