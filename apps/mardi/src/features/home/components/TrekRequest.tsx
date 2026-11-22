import { TrailIcon } from "@/components/ui/TrailIcon";

import { BookingRequestForm } from "./BookingRequestForm";
import { SECTION } from "./contentStyles";

const POINTS = ["Direct local prices, no middlemen", "Your request is written for you"];

type TrekRequestProps = { name: string; days: number };

/** The request form as a section of the column: its heading, the three promises of how it works, and the form in a white card. */
export const TrekRequest = ({ name, days }: TrekRequestProps) => (
  <section aria-labelledby="booking-form-h" id="booking_form" className={SECTION}>
    <h2 id="booking-form-h" className="section-heading">
      Book your {name}
    </h2>
    <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-small text-muted">
      {POINTS.map((point) => (
        <li key={point} className="inline-flex items-center gap-1.5">
          <TrailIcon name="check" size={16} className="text-forest [stroke-width:2.6]" />
          {point}
        </li>
      ))}
    </ul>
    <div className="card mt-3.5 p-5 max-[640px]:p-4">
      <BookingRequestForm trekName={name} days={days} />
    </div>
  </section>
);
