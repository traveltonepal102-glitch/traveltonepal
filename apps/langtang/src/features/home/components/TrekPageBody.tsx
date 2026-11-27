import type { ReactNode } from "react";

import type { HomeCompany, HomeGuide, HomeRating, HomeReview, HomeTrek } from "../types";
import { BookingBand } from "./BookingBand";
import { BookingProvider } from "./BookingContext";
import { PhoneBookingBar } from "./PhoneBookingBar";
import { TrekSections } from "./TrekSections";

type TrekPageBodyProps = {
  trek: HomeTrek;
  company: HomeCompany;
  reviews: readonly HomeReview[];
  rating: HomeRating | null;
  /** "Read before you go": the posts this trek picked. */
  guides: readonly HomeGuide[];
  /** The page's top (TrekHero): inside the booking, as its price card chooses the group the rest of the page follows. */
  top: ReactNode;
  /** After the questions, before the booking band: the website's other treks and its adventures. */
  children: ReactNode;
};

/**
 * A trek at full length, on the home page and on a trek's own page (design: Home): its top, its sections as bands in the
 * trek's own order (with "Read before you go" and the questions last), what follows them, the booking band and the
 * phone's bar.
 */
export const TrekPageBody = ({ trek, company, reviews, rating, guides, top, children }: TrekPageBodyProps) => (
  <BookingProvider prices={trek.pricing.prices}>
    {top}
    <TrekSections trek={trek} company={company} reviews={reviews} rating={rating} guides={guides} />
    {children}
    {trek.sections.includes("booking_cta") && <BookingBand trekName={trek.name} days={trek.days} photo={trek.photos[2] ?? trek.photos[0]} />}
    {trek.pricing.prices.length > 0 && <PhoneBookingBar trekSlug={trek.slug} trekName={trek.name} days={trek.days} />}
  </BookingProvider>
);
