import { GoogleLogo } from "@ttn/ui/google-reviews/GoogleLogo";

import type { ReviewStyle } from "../../types";

/** Grey bars standing for the review's words. */
const TextLines = ({ tone }: { tone: string }) => (
  <span className="flex flex-col gap-1">
    <span className={`h-1.5 w-full rounded-full ${tone}`} />
    <span className={`h-1.5 w-11/12 rounded-full ${tone}`} />
    <span className={`h-1.5 w-2/3 rounded-full ${tone}`} />
  </span>
);

/**
 * A small drawing of one review card in each look, so the choice is seen rather than read. Google's look uses Google's
 * own colours (as the websites do); the website's own look is drawn in neutral colours, as each website has its own.
 */
export const ReviewLookPreview = ({ look }: { look: ReviewStyle }) =>
  look === "google" ? (
    <span aria-hidden="true" className="flex flex-col gap-2 rounded-md border border-solid border-[#dadce0] bg-white p-3">
      <span className="flex items-center gap-2">
        <span className="flex size-6 flex-none items-center justify-center rounded-full bg-[#1a73e8] text-[11px] font-bold text-white">A</span>
        <span className="flex flex-1 flex-col gap-1">
          <span className="h-1.5 w-16 rounded-full bg-[#3c4043]/60" />
          <span className="text-[10px] leading-none tracking-[1px] text-[#fbbc04]">★★★★★</span>
        </span>
        <GoogleLogo size={14} className="flex-none" />
      </span>
      <TextLines tone="bg-[#3c4043]/15" />
      <span className="h-1.5 w-16 rounded-full bg-[#1a73e8]/70" />
    </span>
  ) : (
    <span aria-hidden="true" className="flex flex-col gap-2 rounded-md border border-solid border-line-strong bg-muted/40 p-3">
      <span className="flex items-center gap-2">
        <span className="flex size-6 flex-none items-center justify-center rounded-full bg-ink/10 text-[11px] font-bold text-ink">A</span>
        <span className="flex flex-1 flex-col gap-1">
          <span className="h-1.5 w-16 rounded-full bg-ink/50" />
          <span className="text-[10px] leading-none tracking-[1px] text-ink/60">★★★★★</span>
        </span>
      </span>
      <TextLines tone="bg-ink/15" />
      <span className="h-1.5 w-12 rounded-full bg-ink/40" />
    </span>
  );
