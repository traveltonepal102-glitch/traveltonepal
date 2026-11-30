import { withLanguageVersions } from "@/features/page-versions/languageVersions";
import { BookingPage } from "@/features/booking/components/BookingPage";
import { bookingMetadata } from "@/features/booking/seo";

/** In every language the website offers (it has no row in Pages); a 404 in one it doesn't. */
const REF = { kind: "list", route: "book" } as const;

export const generateMetadata = async () => withLanguageVersions(await bookingMetadata(), REF);

export default BookingPage;
