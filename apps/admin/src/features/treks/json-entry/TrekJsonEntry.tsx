"use client";

import { SelectField } from "@/components/ui/SelectField";
import { JsonEntryPage } from "@/features/json-entry/components/JsonEntryPage";
import type { DraftSaveAction } from "@/features/json-entry/lib/draftSave";
import type { EntryLanguage } from "@/features/json-entry/lib/entryLanguages";

import { TREKS_PATH } from "../constants";
import { TREK_ENTRY } from "./trekEntry";

type TrekJsonEntryProps = {
  siteName: string;
  languages: EntryLanguage[];
  saveAction: DraftSaveAction;
  regions: { id: string; name: string }[];
  /** A region website's own region, picked to start with. */
  siteRegionId: string | null;
};

/** "Enter a trek from JSON": the JSON entry page with the trek's format; saving asks for the region (a JSON has no ids). */
export const TrekJsonEntry = ({ siteName, languages, saveAction, regions, siteRegionId }: TrekJsonEntryProps) => (
  <JsonEntryPage
    type={TREK_ENTRY}
    title="Enter a trek from JSON"
    icon="landscape"
    back={{ href: TREKS_PATH, label: "Treks" }}
    siteName={siteName}
    languages={languages}
    saveAction={saveAction}
    saveFields={
      <SelectField
        name="regionId"
        label="Region"
        hint="The region the trek starts in. Other regions on the route are added in the editor."
        placeholder="Pick a region"
        options={regions.map((region) => ({ value: region.id, label: region.name }))}
        defaultValue={siteRegionId ?? ""}
        className="max-w-90"
      />
    }
  />
);
