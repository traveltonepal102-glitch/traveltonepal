import { createPageVersions } from "@ttn/site-data/i18n/pageVersions";

import { SITE_ROUTES } from "@/lib/routes";

/**
 * Which language each page exists in, and where the language switch leads (the shared language base, bound to this
 * website's addresses): `versionPaths` (a page's address per language; Home for Google only once its main trek is
 * published in the language too), `allPageRefs`, `switchTarget`, `readyLanguages`.
 */
export type { PageRef, PageVersions } from "@ttn/site-data/i18n/pageVersions";

export const { versionPaths, allPageRefs, switchTarget, readyLanguages } = createPageVersions(SITE_ROUTES);
