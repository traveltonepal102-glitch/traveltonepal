import type { AboutListen } from "@ttn/site-data/aboutRows";

import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

/** The admin types steps as "1. We listen": the number is drawn in its circle, so it isn't repeated in the title. */
const withoutNumber = (title: string) => title.replace(/^\d+\.\s*/, "");

/** The white card beside "We listen first": the three steps, numbered, and what we want to understand. Left out when both are empty. */
export const ListenPanel = async ({ listen }: { listen: AboutListen }) => {
  const steps = listen.steps.filter((step) => step.title);
  if (steps.length === 0 && listen.understand.length === 0) return null;
  const { listen: words } = await localWords(ABOUT_WORDS);

  return (
    <div className="min-w-0 rounded-lg border border-solid border-line bg-white p-6 md:p-8 lg:flex-[0_1_520px]">
      {steps.length > 0 && (
        <>
          <h3 className="mb-1.5 text-[22px]! leading-7.5!">{words.steps}</h3>
          <ol>
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-0 border-t border-solid border-line py-4.5">
                <span aria-hidden="true" className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-rhodo font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-lg leading-6.5 font-bold text-charcoal">{withoutNumber(step.title)}</p>
                  {step.text && <p className="mt-1 text-base leading-[1.6] text-muted">{step.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
      {listen.understand.length > 0 && (
        <>
          <h3 className="mt-4.5 mb-3 text-lg! leading-6.5!">{words.understand}</h3>
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {listen.understand.map((item) => (
              <div key={item.label} className="rounded-lg border border-solid border-line bg-white p-4">
                <dt className="text-xs leading-4 font-semibold tracking-[0.16em] text-rhodo uppercase">{item.label}</dt>
                <dd className="mt-1.5 leading-5.5 font-bold text-charcoal">{item.value}</dd>
              </div>
            ))}
          </dl>
          {listen.understandNote && <p className="mt-4 text-[15px] leading-[1.6] text-muted">{listen.understandNote}</p>}
        </>
      )}
    </div>
  );
};
