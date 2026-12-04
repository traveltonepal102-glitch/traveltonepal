"use client";

import type { SiteCurrency } from "@ttn/config/siteLanguage";
import { createContext, use, useMemo, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

import { groupIndexFor, groupRanges } from "../groupSizes";
import type { GroupRange } from "../groupSizes";
import { isStartDateAllowed, todayInNepal } from "../startDate";
import type { HomeGroupPrice } from "../types";

type Booking = {
  prices: readonly HomeGroupPrice[];
  /** The prices' currency (the page's language's once typed in it). */
  currency: SiteCurrency;
  ranges: readonly GroupRange[];
  travellers: number;
  setTravellers: (travellers: number) => void;
  /** The group price these travellers pay. */
  chosenIndex: number;
  /** Choosing a group price sets the travellers to its smallest group. */
  choose: (index: number) => void;
  /** "" until the browser has read the date. */
  today: string;
  /** The start date the visitor picked, "" until they pick one. */
  startDate: string;
  setStartDate: (date: string) => void;
};

const BookingContext = createContext<Booking | null>(null);

/** The date is read once per visit: nothing to listen to. */
const subscribeToNothing = () => () => undefined;

/** The travellers and day chosen on the page: the price list, the booking card, the request form and the phone's bar follow them. */
export const BookingProvider = ({ prices, currency, children }: { prices: readonly HomeGroupPrice[]; currency: SiteCurrency; children: ReactNode }) => {
  const ranges = useMemo(() => groupRanges(prices), [prices]);
  const [travellers, setTravellers] = useState(() => ranges[Math.max(0, prices.findIndex((price) => price.isDefault))]?.min ?? 1);
  // Today, which only the browser knows (the page is built ahead): the earliest day a start date may be.
  const today = useSyncExternalStore(subscribeToNothing, todayInNepal, () => "");
  const [pickedDate, setPickedDate] = useState<string | null>(null);

  const value: Booking = {
    prices,
    currency,
    ranges,
    travellers,
    setTravellers,
    chosenIndex: groupIndexFor(ranges, travellers),
    choose: (index) => setTravellers(ranges[index]?.min ?? travellers),
    today,
    // Only a day the visitor picked: this design has no date picker, so the enquiry and the messages never claim a
    // start date they didn't choose (the Contact form asks for it).
    startDate: pickedDate ?? "",
    // A day typed outside the next 12 months (the field's min and max) is not taken; clearing the field is.
    setStartDate: (date) => (date === "" || isStartDateAllowed(date, today) ? setPickedDate(date) : undefined),
  };
  return <BookingContext value={value}>{children}</BookingContext>;
};

export const useBooking = () => {
  const booking = use(BookingContext);
  if (!booking) throw new Error("useBooking needs a BookingProvider around it.");
  return booking;
};
