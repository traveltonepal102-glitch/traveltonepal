import { MONTH_NAMES, monthNames } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { MonthTiles } from "@/features/home/components/MonthTiles";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { BlogArticle } from "../../types";
import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const VERDICT_CHIP: Record<MonthRating, string> = {
  best: "bg-forest text-snow",
  possible: "bg-sun text-night",
  avoid: "border border-solid border-rule bg-shade text-muted",
};

type BlogMonthsProps = { heading: string; view: "strip" | "table"; months: NonNullable<BlogArticle["months"]> };

/** The blog's months, as coloured tiles or a table with notes, each row an anchor ("#m-oct", in every language) that the blog's text can link to. */
export const BlogMonths = async ({ heading, view, months }: BlogMonthsProps) => {
  const language = await currentLanguage();
  const words = BLOG_BLOCK_WORDS[language];
  const names = monthNames(language);
  return (
    <section aria-label={heading || words.monthByMonth} className="flex flex-col gap-3">
      {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
      {view === "strip" ? (
        <MonthTiles ratings={months.ratings} />
      ) : (
        <div role="group" aria-label={words.monthsScroll} tabIndex={0} className="table-scroll rounded-xl border border-solid border-rule">
          <table className="w-full min-w-120 border-collapse text-[15px] leading-normal">
            <thead>
              <tr>
                {words.monthColumns.map((title) => (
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
                    {names[index]}
                  </th>
                  <td className="px-3 py-2.75 align-top">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-sm leading-5 font-semibold ${VERDICT_CHIP[rating]}`}>{words.verdict[rating]}</span>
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
};
