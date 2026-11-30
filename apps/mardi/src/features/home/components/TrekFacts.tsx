import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeFact } from "../types";
import { PAGE_WORDS } from "../words/pageWords";
import { LABEL } from "./contentStyles";

/**
 * A fact's cell (design: `.facts li`): a hairline above every row but the first and between the two columns; one
 * column up to 640px.
 */
const CELL = [
  "relative flex min-h-17 flex-col justify-center border-0 border-solid border-rule py-3.5 pr-4.5 pl-18",
  "nth-[n+3]:border-t odd:border-r",
  "max-[640px]:border-r-0 max-[640px]:nth-2:border-t",
].join(" ");

/**
 * The trek's key facts (design: V2Home `.facts`): a bordered table of two columns, each fact with its green icon box,
 * its small uppercase term and its value in bold; only the facts the trek has. The icon sits in the term, so the list
 * stays valid HTML.
 */
export const TrekFacts = async ({ facts }: { facts: readonly HomeFact[] }) => {
  const label = (await localWords(PAGE_WORDS)).facts;
  return (
    <dl aria-label={label} className="m-0 mt-5.5 grid grid-cols-2 overflow-hidden rounded-[10px] border border-solid border-rule max-[640px]:grid-cols-1">
      {facts.map((fact) => (
        <div key={fact.label} className={CELL}>
          <dt className={LABEL}>
            <span aria-hidden="true" className="icon-box absolute top-1/2 left-4.5 -translate-y-1/2">
              <TrailIcon name={fact.icon} size={20} />
            </span>
            {fact.label}
          </dt>
          <dd className="m-0 text-[17px] leading-[1.5] font-bold text-text">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
};
