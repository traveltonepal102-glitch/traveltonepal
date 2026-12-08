import type { AboutSafety } from "@ttn/site-data/aboutRows";

import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";

import type { AboutContent } from "../types";

/** The facts' icons in order (acclimatization days, health checks, the rescue plan), the last one repeating. */
const FACT_ICONS: readonly TrailIconName[] = ["bed", "shield", "heart"];

type SafetySectionProps = { safety: AboutSafety; safetyLine: AboutContent["safetyLine"] };

/** The one rule above the four beliefs, on a red band with the logo's K faint behind it: safety, the line that ties it to them, and its facts. */
export const SafetySection = ({ safety, safetyLine }: SafetySectionProps) => {
  if (!safety.heading) return null;

  return (
    <section aria-labelledby="safety-h" className="relative overflow-hidden bg-rhodo py-11 text-white md:py-15">
      <span aria-hidden="true" className="absolute -bottom-30 -left-10 aspect-605/855 w-80 bg-[url(/brand/k-mark-white.svg)] bg-contain bg-no-repeat opacity-10" />
      <div className="wrap relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
        <div className="min-w-0 flex-1">
          {safety.eyebrow && <p className="eyebrow eyebrow-peak text-white">{safety.eyebrow}</p>}
          <h2 id="safety-h" className="mt-3.5 text-white lg:text-[40px]">
            {safety.heading}
          </h2>
          {(safetyLine.lead || safetyLine.text) && (
            <p className="mt-4 text-[19px] leading-7.5">
              {safetyLine.lead} <strong className="font-bold">{safetyLine.text}</strong>
            </p>
          )}
        </div>
        {safety.facts.length > 0 && (
          <ul className="flex min-w-0 flex-col gap-3 lg:flex-[0_1_520px]">
            {safety.facts.map((fact, index) => (
              <li key={fact.title} className="flex items-center gap-3.5 rounded-lg bg-white/12 p-5">
                <span aria-hidden="true" className="inline-flex size-11.5 flex-none items-center justify-center rounded-brand bg-white/18">
                  <TrailIcon name={FACT_ICONS[Math.min(index, FACT_ICONS.length - 1)]} size={23} />
                </span>
                <div>
                  <p className="text-lg leading-6 font-bold">{fact.title}</p>
                  {fact.text && <p className="mt-1 text-[15px] leading-5.5 text-on-rhodo-muted">{fact.text}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
