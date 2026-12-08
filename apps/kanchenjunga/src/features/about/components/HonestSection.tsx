import type { AboutHonest } from "@ttn/site-data/aboutRows";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";

import { ABOUT_SECTIONS } from "../sections";
import { BeliefQuote } from "./BeliefQuote";

/** "We're honest" on charcoal: the text beside when we speak up, then real advice we have given with who it was for. */
export const HonestSection = ({ honest }: { honest: AboutHonest }) => {
  if (!honest.heading) return null;

  return (
    <section id={ABOUT_SECTIONS.honest} aria-labelledby="honest-h" className="bg-charcoal py-11 text-white md:py-16">
      <div className="wrap">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col">
            <SectionHeading id="honest-h" eyebrow={honest.eyebrow || honest.card.title} title={honest.heading} isOnDark />
            <div className="mt-6 flex flex-col gap-4 text-lg leading-[1.75] text-white/86">
              {honest.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <BeliefQuote quote={honest.quote} isOnDark />
          </div>
          {honest.points.length > 0 && (
            <ul className="grid min-w-0 flex-1 gap-3.5 sm:grid-cols-2">
              {honest.points.map((point) => (
                <li key={point.title} className="rounded-lg border border-solid border-white/14 bg-white/6 p-6">
                  <p className="flex items-center gap-2.5 text-lg leading-6 font-bold text-white">
                    <TrailIcon name="check" size={22} className="flex-none" />
                    {point.title}
                  </p>
                  {point.text && <p className="mt-2.5 text-base leading-[1.6] text-white/80">{point.text}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
        {honest.advice.length > 0 && (
          <>
            {honest.adviceHeading && <h3 className="mt-16 mb-5 text-[26px]! leading-8! text-white!">{honest.adviceHeading}</h3>}
            <ul className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${honest.adviceHeading ? "" : "mt-16"}`}>
              {honest.advice.map((advice) => (
                <li key={advice.quote}>
                  <figure className="flex h-full flex-col rounded-lg bg-white p-6 text-charcoal">
                    <span aria-hidden="true" className="text-[40px] leading-8 font-bold text-rhodo">
                      “
                    </span>
                    <blockquote className="mt-2.5 text-lg leading-[1.5] font-semibold">“{advice.quote}”</blockquote>
                    {advice.who && <figcaption className="mt-3 text-sm leading-5 text-muted">{advice.who}</figcaption>}
                  </figure>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
};
