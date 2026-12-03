import type { SiteCurrency } from "@ttn/config/siteLanguage";
import type { SiteImageSource } from "@ttn/site-data/images";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import type { GroupRange } from "@/features/home/groupSizes";

/** One group price of a trek, with the group sizes its label stands for. */
export type BookingPrice = { label: string; priceUsd: number; range: GroupRange };

/** A trek the booking page offers: what its steps and summary need, read from the trek's page data. */
export type BookingTrek = {
  slug: string;
  name: string;
  days: number;
  href: string;
  image?: SiteImageSource;
  /** Smallest group first; empty when the trek editor has no prices (the page then asks for a price). */
  prices: BookingPrice[];
  /** The currency of its prices and porter price (the page's language's once typed in it). */
  currency: SiteCurrency;
  /** Jan–Dec from the trek's regions, or empty. */
  ratings: MonthRating[];
  /** The porter's price for the whole trek from "Not included", and that line's words; null when the trek names none. */
  porter: { priceUsd: number; text: string } | null;
  /** "Included" titles, for the summary. */
  included: string[];
};

export type BookingDetails = { name: string; email: string; phone: string; country: string; notes: string };

export type DetailsErrors = Partial<Record<keyof BookingDetails, string>>;

export type DepositMethod = "card" | "bank";

/** The visitor's choices so far (what the steps fill in). */
export type BookingChoices = {
  trek: BookingTrek;
  /** "2027-04-12", or "" before a day is picked. */
  startDate: string;
  people: number;
  hasPorter: boolean;
  details: BookingDetails;
  method: DepositMethod;
};

/** The money for the summary and the message; null where the trek has no prices. */
export type BookingCost = {
  perPerson: number;
  groupLabel: string;
  porters: number;
  porterTotal: number;
  total: number;
  deposit: number;
  balance: number;
};
