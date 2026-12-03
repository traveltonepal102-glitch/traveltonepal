import type { ReactNode } from "react";

import { localWords } from "@/lib/i18n/localWords";

import { SHARED_COMPONENT_WORDS } from "./sharedWords";

/**
 * The page area while a clicked link's page loads (a route's `loading.tsx`). Shown on clicks only: a direct visit
 * gets the finished page (prerendered; `[slug]` and the blog pages wait for it with `ensureStatic = "navigation"`),
 * so Google never sees it.
 */
export const PageLoading = async ({ children }: { children: ReactNode }) => {
  const words = await localWords(SHARED_COMPONENT_WORDS);
  return (
    <main id="main" aria-busy="true">
      <p role="status" className="sr-only">
        {words.loading}
      </p>
      {children}
    </main>
  );
};
