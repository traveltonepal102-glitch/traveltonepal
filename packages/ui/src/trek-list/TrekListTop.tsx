import type { ReactNode } from "react";

import type { trekListFacts } from "../lib/trekListFacts";
import { trekListIcon } from "./trekListIcons";

const FACT_ICONS = { treks: "hiking", days: "calendar_month", price: "payments", private: "groups" } as const;

/** The website's breadcrumb, made light for the dark top. */
const CRUMBS = "[&_a]:text-white/80! [&_a:hover]:text-white! [&_nav]:text-white/70! [&_span[aria-current]]:text-white!";

type TrekListTopProps = {
  breadcrumbs: ReactNode;
  /** The photo behind the words, filling the top; none = the plain dark band. */
  photo?: ReactNode;
  eyebrow: string;
  heading: string;
  intro: string;
  facts: ReturnType<typeof trekListFacts>;
  search: ReactNode;
};

/** The Treks page's top (as Travel To Nepal's): on a darkened photo the breadcrumb, label, title, intro, facts and search. */
export const TrekListTop = ({ breadcrumbs, photo, eyebrow, heading, intro, facts, search }: TrekListTopProps) => (
  <section aria-labelledby="treks-title" className="relative isolate overflow-hidden bg-(--tl-band) text-white">
    {photo}
    {/* Phones get stronger shading: the words run across the whole photo there. */}
    {photo && <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-(--tl-band)/95 via-(--tl-band)/88 to-(--tl-band)/75 md:via-(--tl-band)/78 md:via-55% md:to-(--tl-band)/35" />}
    <div className="wrap relative flex flex-col gap-4 pt-6 pb-11">
      <div className={CRUMBS}>{breadcrumbs}</div>
      {eyebrow && <p className="m-0 text-[13px] leading-5 font-bold tracking-[0.12em] text-(--tl-band-accent) uppercase">{eyebrow}</p>}
      <h1 id="treks-title" className="m-0 max-w-190 text-[clamp(32px,4.2vw,50px)]! leading-[1.1]! text-white!">
        {heading}
      </h1>
      {intro && <p className="m-0 max-w-160 text-lg leading-7.5 text-white/88">{intro}</p>}
      {facts.length > 0 && (
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0 pt-1">
          {facts.map((fact) => (
            <li key={fact.icon} className="inline-flex items-center gap-1.5 rounded-full border border-solid border-white/20 bg-white/12 px-3 py-1.5 text-[13px] leading-5 font-semibold">
              <span className="inline-flex text-(--tl-band-accent)">{trekListIcon(FACT_ICONS[fact.icon], 16)}</span>
              {fact.text}
            </li>
          ))}
        </ul>
      )}
      {search && <div className="pt-1">{search}</div>}
    </div>
  </section>
);
