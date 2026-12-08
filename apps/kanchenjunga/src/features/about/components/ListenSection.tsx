import type { AboutListen } from "@ttn/site-data/aboutRows";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import { BeliefQuote } from "./BeliefQuote";
import { ListenPanel } from "./ListenPanel";

/** "We listen first" on snow: the text, the quote and the questions we ask, beside the card with how we listen. */
export const ListenSection = async ({ listen }: { listen: AboutListen }) => {
  if (!listen.heading) return null;
  const { listen: words } = await localWords(ABOUT_WORDS);

  return (
    <section id={ABOUT_SECTIONS.listen} aria-labelledby="listen-h" className="bg-snow py-11 md:py-16">
      <div className="wrap flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex min-w-0 flex-1 flex-col">
          <SectionHeading id="listen-h" eyebrow={listen.eyebrow || listen.card.title} title={listen.heading} />
          <div className="mt-6 flex flex-col gap-4 text-lg leading-[1.75] text-text">
            {listen.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <BeliefQuote quote={listen.quote} />
          {listen.questions.length > 0 && (
            <>
              <h3 className="mt-9 mb-3.5 text-sm! leading-5! font-semibold! tracking-[0.2em] text-muted! uppercase">{words.questions}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {listen.questions.map((question) => (
                  <li key={question} className="flex items-center gap-2 rounded-full border border-solid border-line bg-white px-4 py-3 text-[15px] leading-5">
                    <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-rhodo" />
                    {question}
                  </li>
                ))}
              </ul>
            </>
          )}
          {listen.example && (
            <p className="mt-6 text-base leading-[1.6]">
              <strong className="font-semibold text-charcoal">{words.example}</strong> {listen.example}
            </p>
          )}
        </div>
        <ListenPanel listen={listen} />
      </div>
    </section>
  );
};
