import type { NextStep } from "@ttn/site-data/contactContent";

import { localWords } from "@/lib/i18n/localWords";

import { CONTACT_WORDS } from "../contactWords";

/** What happens after they write, beside the form: numbered steps, the first one filled in red (design: Contact). */
export const NextSteps = async ({ steps }: { steps: readonly NextStep[] }) => {
  const words = await localWords(CONTACT_WORDS);
  return (
    <section aria-labelledby="contact-next-h" className="rounded-lg bg-snow p-6 md:p-8">
      <h2 id="contact-next-h" className="text-[22px]! leading-7!">
        {words.nextSteps}
      </h2>
      <ol className="mt-5.5 flex flex-col gap-6.5">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4.5">
            <span
              aria-hidden="true"
              className={`inline-flex size-11 flex-none items-center justify-center rounded-full border-2 border-solid border-rhodo font-bold ${index === 0 ? "bg-rhodo text-white" : "bg-white text-rhodo"}`}
            >
              {index + 1}
            </span>
            <div className="flex min-w-0 flex-col">
              {step.when && <p className="text-xs leading-4.5 font-semibold tracking-[0.16em] text-rhodo uppercase">{step.when}</p>}
              <h3 className="mt-1 text-lg! leading-6!">{step.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
