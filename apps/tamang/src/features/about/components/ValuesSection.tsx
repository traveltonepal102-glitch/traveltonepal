import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent } from "../types";

type ValuesSectionProps = Pick<AboutContent, "listen" | "honest" | "flexible" | "openMind" | "safetyLine">;

/**
 * "Our values" (design: About, four numbered columns on a rule): the four beliefs' cards from Pages › About (listen,
 * honest, flexible, open mind), each shown when it has a title, with the rule they all rest on. Left out when none has one.
 */
export const ValuesSection = async ({ listen, honest, flexible, openMind, safetyLine }: ValuesSectionProps) => {
  const values = [listen, honest, flexible, openMind].map((belief) => belief.card).filter((card) => card.title);
  if (values.length === 0) return null;
  const rule = [safetyLine.lead, safetyLine.text].filter(Boolean).join(" ");
  const { values: words } = await localWords(ABOUT_WORDS);

  return (
    <section id={ABOUT_SECTIONS.beliefs} aria-labelledby="beliefs-h" className="border-0 border-y border-solid border-line bg-snow">
      <div className="wrap flex flex-col gap-7 py-16">
        <div className="flex max-w-180 flex-col gap-2.5">
          <p className="eyebrow">{words.eyebrow}</p>
          <h2 id="beliefs-h">{values.length === 4 ? words.four : words.some}</h2>
          {rule && <p className="text-muted">{rule}</p>}
        </div>
        <ol className="m-0 grid list-none border-0 border-t border-solid border-ink p-0 min-[600px]:grid-cols-2 min-[1100px]:grid-cols-4">
          {values.map((value, index) => (
            <li key={value.title} className="flex flex-col gap-2.5 pt-5.5 pr-6 pb-2">
              <span aria-hidden="true" className="font-display text-[40px] leading-none font-light text-rust">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[22px] leading-tight">{value.title}</h3>
              {value.text && <p className="text-base text-muted">{value.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
