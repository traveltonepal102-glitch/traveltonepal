import type { ReactNode } from "react";

/** A numbered step's heading inside a <fieldset>, e.g. "1 Card style", with the line explaining it. */
export const StepLegend = ({ step, title, children }: { step: number; title: string; children: ReactNode }) => (
  <>
    <legend className="mb-1 flex items-center gap-2 p-0 font-semibold text-ink">
      <span className="flex size-6 flex-none items-center justify-center rounded-full bg-brand text-xs font-bold text-on-brand">{step}</span>
      {title}
    </legend>
    <p className="m-0 mb-3 pl-8 text-caption text-muted-foreground">{children}</p>
  </>
);
