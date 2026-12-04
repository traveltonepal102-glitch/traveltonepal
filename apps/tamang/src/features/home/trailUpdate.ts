import type { SiteLanguage } from "@ttn/config/siteLanguage";

import { formatDay } from "@/lib/format";

import type { HomeTrek } from "./types";

/** The trail update as the page shows it: the note and "12 Nov 2026"; null without a note (or on a view from before it). */
export const toTrailUpdate = (text: string | undefined, checkedOn: string | null | undefined, language: SiteLanguage): HomeTrek["trailUpdate"] => {
  const note = text?.trim();
  if (!note) return null;
  return { text: note, checkedOn: checkedOn ? formatDay(checkedOn, language) : "" };
};
