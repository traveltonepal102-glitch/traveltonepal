import Image from "next/image";

type BlogEmptyStateProps = {
  /** What was searched for; "" when a topic alone found nothing. */
  q: string;
  isFiltering: boolean;
  onClear?: () => void;
};

/** Nothing to list (design: Blog, the empty search): what to try instead and the way back to every guide; with no guides at all, a line saying they come. */
export const BlogEmptyState = ({ q, isFiltering, onClear }: BlogEmptyStateProps) => (
  <div role="status" className="flex flex-wrap items-center gap-5 rounded-lg bg-mist p-7">
    <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="64px" className="size-16 flex-none object-contain" />
    <div className="flex flex-[1_1_320px] flex-col gap-1">
      <p className="font-display text-[22px] leading-tight font-bold text-ink">{isFiltering ? (q ? `No guides match “${q}” yet` : "No guides on this topic yet") : "Our first guides are on the way"}</p>
      <p className="text-night">
        {isFiltering ? "Try “permits”, “altitude” or “teahouses”, or ask us on WhatsApp. We may write that guide next." : "Our guides are writing them now. Until then, ask us anything on WhatsApp."}
      </p>
    </div>
    {isFiltering && (
      <button
        type="button"
        onClick={onClear}
        className="inline-flex min-h-12 cursor-pointer items-center rounded-md border-[1.5px] border-solid border-night bg-snow px-5 font-[inherit] font-bold text-night hover:bg-sand"
      >
        Show all guides
      </button>
    )}
  </div>
);
