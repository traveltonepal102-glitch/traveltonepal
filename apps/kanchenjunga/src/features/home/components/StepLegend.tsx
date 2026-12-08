import type { ReactNode } from "react";

type StepLegendProps = { step: number; stepLabel: string; children: ReactNode };

/** A booking step's legend (design: the price band's three steps): its number in a red circle, then its title. */
export const StepLegend = ({ step, stepLabel, children }: StepLegendProps) => (
  <legend className="flex items-center gap-2.5 p-0 text-lg leading-6 font-bold text-charcoal">
    <span aria-hidden="true" className="inline-flex size-7 flex-none items-center justify-center rounded-full bg-rhodo text-sm leading-none font-bold text-white">
      {step}
    </span>
    <span className="sr-only">{stepLabel}: </span>
    {children}
  </legend>
);
