import { PageLoading } from "@/components/shared/PageLoading";
import { TreksPageSkeleton } from "@/features/treks-list/components/TreksPageSkeleton";

/** Shown at once when a link to the Treks page is clicked, until the page arrives. */
const TreksLoading = () => (
  <PageLoading>
    <TreksPageSkeleton />
  </PageLoading>
);

export default TreksLoading;
