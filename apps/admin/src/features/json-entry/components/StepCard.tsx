import type { ReactNode } from "react";

type StepCardProps = { step: number; title: string; description: ReactNode; children: ReactNode };

/** One numbered step of the JSON entry page. */
export const StepCard = ({ step, title, description, children }: StepCardProps) => (
  <section className="flex gap-4 rounded-xl border border-solid border-border bg-surface p-5 max-tablet:flex-col max-tablet:gap-3 max-tablet:p-4">
    <span aria-hidden className="inline-flex size-9 flex-none items-center justify-center rounded-full bg-brand font-display text-base font-extrabold text-on-brand">
      {step}
    </span>
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="m-0 font-display text-lg font-extrabold text-ink">
          <span className="sr-only">Step {step}: </span>
          {title}
        </h2>
        <p className="m-0 max-w-195 text-body-sm text-text">{description}</p>
      </div>
      {children}
    </div>
  </section>
);
