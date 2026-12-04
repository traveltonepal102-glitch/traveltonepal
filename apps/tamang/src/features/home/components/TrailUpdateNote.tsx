import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/**
 * The trail update at the top of the main column (design: Main, "Trail update"): the trek editor's note about the trail
 * now, then the day it was checked in quieter words. Nothing without a note.
 */
export const TrailUpdateNote = async ({ update }: { update: HomeTrek["trailUpdate"] }) => {
  if (!update) return null;
  const { trailUpdate: words } = await localWords(TREK_PAGE_WORDS);

  return (
    <div role="note" className="flex items-start gap-4 rounded-md border-[1.5px] border-solid border-rust bg-snow px-5.5 py-4.5 max-sm:flex-col max-sm:gap-1.5">
      <span className="flex-none pt-0.75 font-display text-xs leading-normal font-semibold tracking-[0.2em] text-rust uppercase">{words.label}</span>
      <p className="text-base">
        {update.text}
        {update.checkedOn && <span className="text-muted"> {words.updated(update.checkedOn)}</span>}
      </p>
    </div>
  );
};
