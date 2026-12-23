import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { entryLanguagesOf } from "@/features/json-entry/lib/entryLanguages";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { saveTrekDraftFromJson } from "@/features/treks/actions/saveTrekDraftFromJson";
import { TrekJsonEntry } from "@/features/treks/json-entry/TrekJsonEntry";
import { listRegionOptions } from "@/features/treks/services/treksRepository";

export const metadata: Metadata = { title: "Enter a trek from JSON" };

/** Paste a trek Claude wrote as JSON, check it, read it through and save it as a new draft (decided 2026-12-23). */
const TrekJsonPage = async () => {
  await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const regions = await listRegionOptions();
  return (
    <TrekJsonEntry
      siteName={site.name}
      languages={entryLanguagesOf(site)}
      saveAction={saveTrekDraftFromJson.bind(null, site.id)}
      regions={regions.map(({ id, name }) => ({ id, name }))}
      siteRegionId={site.regionId}
    />
  );
};

export default TrekJsonPage;
