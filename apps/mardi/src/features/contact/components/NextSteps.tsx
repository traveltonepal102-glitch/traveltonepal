import type { NextStep } from "@ttn/site-data/contactContent";

import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";

/** "What happens next" (design: the paper band): the steps after they write, as numbered cards, the last number in the sun's colour. */
export const NextSteps = async ({ steps }: { steps: readonly NextStep[] }) => {
  const { nextSteps } = await localWords(CONTACT_WORDS);
  return (
    <section aria-labelledby="contact-next-h" className="border-0 border-y border-solid border-rule bg-paper py-11">
      <div className="wrap">
        <h2 id="contact-next-h" className="section-heading">
          {nextSteps}
        </h2>
        <ol className="mt-4.5 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="card px-5 py-4.5">
              <p className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`flex size-8 flex-none items-center justify-center rounded-full text-sm font-bold ${index === steps.length - 1 ? "bg-sun text-night" : "bg-forest text-snow"}`}>
                  {index + 1}
                </span>
                {step.when && <span className="eyebrow">{step.when}</span>}
              </p>
              <h3 className="mt-2.5 text-[17px] leading-[1.45]">{step.title}</h3>
              {step.text && <p className="text-small text-muted">{step.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
