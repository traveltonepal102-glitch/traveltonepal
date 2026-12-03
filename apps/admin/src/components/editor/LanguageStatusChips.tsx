import { cn } from "@ttn/ui/lib/utils";

import type { TranslationStatus } from "@/features/sites/lib/translationStatus";
import { translationStatusLabel } from "@/features/sites/lib/translationStatus";

const STATE_STYLES: Record<TranslationStatus["state"], string> = {
  main: "",
  missing: "border-border text-muted-foreground",
  draft: "border-border text-text",
  published: "border-brand text-brand",
};

/** A list row's other languages (2026-11-29): "DE Draft", "DE Published", with a mark when the main language changed since. */
export const LanguageStatusChips = ({ statuses }: { statuses?: readonly TranslationStatus[] }) => {
  const others = (statuses ?? []).filter((status) => status.state !== "main");
  if (others.length === 0) return null;
  return (
    <span className="mt-1 flex flex-wrap gap-1">
      {others.map((status) => (
        <span
          key={status.language}
          title={translationStatusLabel(status)}
          className={cn("rounded-full border border-solid px-2 py-px text-xs font-bold whitespace-nowrap", STATE_STYLES[status.state], status.isOutdated && "border-danger text-danger")}
        >
          {status.language.toUpperCase()} {status.state === "missing" ? "—" : status.state === "draft" ? "Draft" : "Live"}
          {status.isOutdated && " · update"}
        </span>
      ))}
    </span>
  );
};
