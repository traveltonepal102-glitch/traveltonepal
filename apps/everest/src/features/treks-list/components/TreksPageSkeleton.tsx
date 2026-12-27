import { TrekListSkeleton } from "@ttn/ui/trek-list/TrekListSkeleton";

import { PageLoading } from "@/components/shared/PageLoading";

import { TREKS_THEME } from "../treksTheme";

/** The Treks page in outline, in this website's colours. */
export const TreksPageSkeleton = () => (
  <PageLoading>
    <div className={TREKS_THEME}>
      <TrekListSkeleton />
    </div>
  </PageLoading>
);
