import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/trailIconPaths";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";
import { ABOUT_SECTIONS } from "../sections";
import type { AboutContent } from "../types";

type PromiseCard = { title: string; text: string };

/** Each card's look in order (design: About, values): night, two on paper, panda orange. */
const LOOKS: readonly { box: string; icon: string; text: string; name: TrailIconName }[] = [
  { box: "bg-night text-snow", icon: "bg-panda text-ink", text: "text-on-night", name: "users" },
  { box: "border border-solid border-line bg-paper text-ink", icon: "bg-night text-snow", text: "text-ink", name: "check" },
  { box: "border border-solid border-line bg-paper text-ink", icon: "bg-night text-snow", text: "text-ink", name: "route" },
  { box: "bg-panda text-ink", icon: "bg-ink text-panda", text: "text-ink", name: "heart" },
];

type PromisesSectionProps = Pick<AboutContent, "listen" | "honest" | "flexible" | "openMind" | "safetyLine">;

/**
 * "What makes us different" (design: About, four value cards): the four beliefs' cards from Pages › About (listen,
 * honest, flexible, open mind), each shown when it has a title, with the rule they all rest on. Left out when none has one.
 */
export const PromisesSection = async ({ listen, honest, flexible, openMind, safetyLine }: PromisesSectionProps) => {
  const cards: PromiseCard[] = [listen, honest, flexible, openMind].map((belief) => belief.card).filter((card) => card.title);
  if (cards.length === 0) return null;
  const rule = [safetyLine.lead, safetyLine.text].filter(Boolean).join(" ");
  const { promises: words } = await localWords(ABOUT_WORDS);

  return (
    <section id={ABOUT_SECTIONS.beliefs} aria-labelledby="beliefs-h" className="border-0 border-y border-solid border-line bg-snow py-[clamp(56px,8vw,96px)]">
      <div className="wrap flex flex-col gap-7">
        <div className="flex max-w-160 flex-col gap-3">
          <p className="eyebrow">{words.eyebrow}</p>
          <h2 id="beliefs-h">{cards.length === 4 ? words.four : words.some}</h2>
          {rule && <p className="text-muted">{rule}</p>}
        </div>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]">
          {cards.map((card, index) => {
            const look = LOOKS[index % LOOKS.length];
            return (
              <li key={card.title} className={`flex flex-col gap-3 rounded-lg p-6 ${look.box}`}>
                <span aria-hidden="true" className={`flex size-12 items-center justify-center rounded-full ${look.icon}`}>
                  <TrailIcon name={look.name} size={24} />
                </span>
                <h3>{card.title}</h3>
                {card.text && <p className={`text-[15px] ${look.text}`}>{card.text}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
