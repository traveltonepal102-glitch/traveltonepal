import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomeFact } from "../types";

/** One fact: its icon beside the label over the value. A <dl> per fact, as a <dl> may hold only <dt>/<dd> pairs. */
const Fact = ({ fact }: { fact: HomeFact }) => {
  const isFigure = fact.kind === "figure";
  return (
    <>
      <span className={`inline-flex flex-none items-center justify-center rounded-full bg-ice text-ocean ${isFigure ? "size-11" : "size-10"}`}>
        <TrailIcon name={fact.icon} size={isFigure ? 20 : 18} />
      </span>
      <dl className="m-0 flex min-w-0 flex-col gap-0.5">
        <dt className="text-[13px] leading-5 text-muted">{fact.label}</dt>
        <dd className={`m-0 text-ink ${isFigure ? "text-lg leading-6 font-semibold" : "text-[15px] leading-6 font-medium"}`}>{fact.value}</dd>
      </dl>
    </>
  );
};

/**
 * The trek at a glance on the ice band: the short figures (days, difficulty, altitude, distance) in one row, the typed
 * details under them in two columns, so a long sentence gets a wide line instead of a narrow tower. Only the facts filled in.
 */
export const TrekFacts = ({ facts }: { facts: readonly HomeFact[] }) => {
  const figures = facts.filter((fact) => fact.kind === "figure");
  const details = facts.filter((fact) => fact.kind === "detail");
  return (
    <div className="rounded-[22px] border border-solid border-line bg-snow px-5 sm:px-7">
      {figures.length > 0 && (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-5 py-6 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-0 lg:divide-x lg:divide-line">
          {figures.map((fact) => (
            <li key={fact.label} className="flex items-center gap-3.5 lg:px-5 lg:first:pl-0 lg:last:pr-0 xl:px-7">
              <Fact fact={fact} />
            </li>
          ))}
        </ul>
      )}
      {details.length > 0 && (
        <ul className={`grid gap-x-10 lg:grid-cols-2 ${figures.length > 0 ? "border-t border-solid border-line" : ""}`}>
          {details.map((fact) => (
            <li key={fact.label} className="flex items-start gap-3.5 border-t border-solid border-line py-5 first:border-t-0 lg:nth-2:border-t-0">
              <Fact fact={fact} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
