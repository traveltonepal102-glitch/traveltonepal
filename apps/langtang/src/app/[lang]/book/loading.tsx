import { PageLoading } from "@/components/shared/PageLoading";
import { BookingFlowSkeleton } from "@/features/booking/components/BookingFlowSkeleton";

/** Shown at once when a link to the booking page is clicked, until the page arrives. */
const BookingLoading = () => (
  <PageLoading>
    <div className="wrap max-w-[1180px]! pt-7 pb-18">
      <BookingFlowSkeleton />
    </div>
  </PageLoading>
);

export default BookingLoading;
