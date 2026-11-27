import type { HomeFact } from "../types";

/** The design's five facts, in its order; a trek without one of them shows its next facts instead. */
const PREFERRED = ["Duration", "Highest point", "Difficulty", "Stay", "Start and finish"];
const SHOWN = 5;

const pickFacts = (facts: readonly HomeFact[]) => {
  const preferred = PREFERRED.flatMap((label) => facts.filter((fact) => fact.label === label));
  return [...preferred, ...facts.filter((fact) => !preferred.includes(fact))].slice(0, SHOWN);
};

/** The key facts across the bottom of the hero (design: the strip on the photo), only those filled in. */
export const HeroFacts = ({ facts }: { facts: readonly HomeFact[] }) => (
  <div className="relative border-0 border-t border-solid border-white/14 bg-night/82">
    <dl className="wrap m-0 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-4">
      {pickFacts(facts).map((fact) => (
        <div key={fact.label} className="flex flex-col py-4">
          <dt className="text-[13px] text-on-night-muted">{fact.label}</dt>
          <dd className="m-0 font-display text-xl leading-[1.3] font-bold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);
