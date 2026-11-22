import { MONTH_NAMES } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { MonthTiles } from "@/features/home/components/MonthTiles";

import type { BlogArticle } from "../../types";

const VERDICT: Record<MonthRating, { label: string; chip: string }> = {
  best: { label: "Best", chip: "bg-forest text-snow" },
  possible: { label: "Possible", chip: "bg-sun text-night" },
  avoid: { label: "Avoid", chip: "border border-solid border-rule bg-shade text-muted" },
};

type BlogMonthsProps = { heading: string; view: "strip" | "table"; months: NonNullable<BlogArticle["months"]> };

/** The blog's months, as coloured tiles or a table with notes, each row an anchor ("#m-oct") that the blog's text can link to. */
export const BlogMonths = ({ heading, view, months }: BlogMonthsProps) => (
  <section aria-label={heading || "Month by month"} className="flex flex-col gap-3">
    {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
    {view === "strip" ? (
      <MonthTiles ratings={months.ratings} />
    ) : (
      <div role="group" aria-label="Months, scrolls sideways" tabIndex={0} className="table-scroll rounded-xl border border-solid border-rule">
        <table className="w-full min-w-120 border-collapse text-[15px] leading-normal">
          <thead>
            <tr>
              {["Month", "Verdict", "On the trail", "Crowds"].map((title) => (
                <th key={title} scope="col" className="border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase">
                  {title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {months.ratings.map((rating, index) => (
              <tr key={MONTH_NAMES[index]} id={`m-${MONTH_NAMES[index].toLowerCase()}`} className="border-0 border-t border-solid border-rule-soft first:border-t-0">
                <th scope="row" className="px-3 py-2.75 text-left align-top font-bold text-night">
                  {MONTH_NAMES[index]}
                </th>
                <td className="px-3 py-2.75 align-top">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-sm leading-5 font-semibold ${VERDICT[rating].chip}`}>{VERDICT[rating].label}</span>
                </td>
                <td className="px-3 py-2.75 align-top">{months.notes[index]?.onTheTrail}</td>
                <td className="px-3 py-2.75 align-top whitespace-nowrap">{months.notes[index]?.crowds}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
);
