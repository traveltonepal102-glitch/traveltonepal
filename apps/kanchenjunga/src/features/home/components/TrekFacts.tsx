import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTopFact } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

/** Five red bars, as many filled as the grade (the trek editor's 1–5). */
const GradeBars = ({ grade }: { grade: number }) => (
  <span aria-hidden="true" className="mt-1.5 flex gap-1">
    {Array.from({ length: 5 }, (_, bar) => (
      <span key={bar} className={`h-1.5 w-5.5 rounded-xs ${bar < grade ? "bg-rhodo" : "bg-line"}`} />
    ))}
  </span>
);

/**
 * The trek at a glance (design: the white facts strip along the bottom of the hero): only the facts filled in, each with
 * its icon, its label in spaced capitals, its value and the note under it (the grade as bars too).
 */
export const TrekFacts = async ({ facts }: { facts: readonly HomeTopFact[] }) => {
  const { facts: label } = (await localWords(TREK_PAGE_WORDS)).top;
  return (
    <dl aria-label={label} className="m-0 mt-10 grid grid-cols-2 rounded-t-lg bg-white text-charcoal shadow-[0_-10px_40px_rgb(0_0_0/0.18)] md:mt-12 md:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
      {facts.map((fact) => (
        <div key={fact.label} className="flex items-start gap-3 border-0 border-solid border-line px-5 py-4 max-md:border-b max-md:px-3.5 max-md:py-3 max-md:odd:border-r max-md:last:col-span-2 max-md:last:border-r-0 max-md:last:border-b-0 md:border-r md:last:border-r-0">
          <span className="inline-flex size-9 flex-none items-center justify-center rounded-brand bg-rhodo-tint text-rhodo max-md:hidden">
            <TrailIcon name={fact.icon} size={18} />
          </span>
          <div className="min-w-0">
            <dt className="text-[11px] leading-4 font-semibold tracking-[0.18em] text-muted uppercase">{fact.label}</dt>
            <dd className="m-0 mt-1 text-lg leading-6 font-bold max-md:text-base max-md:leading-5.5">{fact.value}</dd>
            {fact.note && <dd className="m-0 mt-0.5 text-[13px] leading-4.5 text-muted">{fact.note}</dd>}
            {fact.grade && (
              <dd className="m-0">
                <GradeBars grade={fact.grade} />
              </dd>
            )}
          </div>
        </div>
      ))}
    </dl>
  );
};
