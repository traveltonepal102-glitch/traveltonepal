import { localWords } from "@/lib/i18n/localWords";

import { BLOG_BLOCK_WORDS } from "./blogBlockWords";

const SCROLLER = "table-scroll rounded-xl border border-solid border-rule";
const CELL = "px-3 py-2.75 text-left align-top";
/** A head cell (design: `.tbl th`): small capitals on shade. */
const HEAD = "border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left align-top text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase";
const ROW = "border-0 border-t border-solid border-rule-soft first:border-t-0";
const FOOT = "border-0 border-t border-solid border-rule bg-shade font-bold text-night";

type BlogTableProps = { heading: string; header: readonly string[]; rows: readonly (readonly string[])[]; footer: readonly string[]; hasRowHeadings: boolean };

/** The admin's table. It scrolls sideways on a phone, and can be reached by keyboard to do so. */
export const BlogTable = async ({ heading, header, rows, footer, hasRowHeadings }: BlogTableProps) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.table} className="flex flex-col gap-3">
      {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
      <div role="group" aria-label={words.tableScrolls} tabIndex={0} className={SCROLLER}>
        <table className="w-full border-collapse text-[15px] leading-normal">
          {header.length > 0 && (
            <thead>
              <tr>
                {header.map((cell, index) => (
                  <th key={index} scope="col" className={HEAD}>
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className={ROW}>
                {row.map((cell, index) =>
                  hasRowHeadings && index === 0 ? (
                    <th key={index} scope="row" className={`${CELL} font-bold text-night`}>
                      {cell}
                    </th>
                  ) : (
                    <td key={index} className={CELL}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
          {footer.length > 0 && (
            <tfoot className={FOOT}>
              <tr>
                {footer.map((cell, index) => (
                  <td key={index} className={CELL}>
                    {cell}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  );
};

type BlogCostTableProps = { heading: string; rows: readonly { item: string; price: string }[]; totalLabel: string; total: string };

/** A list of costs, with a total when there is one. */
export const BlogCostTable = async ({ heading, rows, totalLabel, total }: BlogCostTableProps) => {
  const words = await localWords(BLOG_BLOCK_WORDS);
  return (
    <section aria-label={heading || words.costs} className="flex flex-col gap-3">
      {heading && <h3 className="pt-2 text-xl">{heading}</h3>}
      <div role="group" aria-label={words.costsScroll} tabIndex={0} className={SCROLLER}>
        <table className="w-full border-collapse text-[15px] leading-normal">
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className={ROW}>
                <th scope="row" className={`${CELL} font-normal`}>
                  {row.item}
                </th>
                <td className="px-3 py-2.75 text-right font-bold whitespace-nowrap text-night">{row.price}</td>
              </tr>
            ))}
          </tbody>
          {totalLabel && total && (
            <tfoot className={FOOT}>
              <tr>
                <th scope="row" className={CELL}>
                  {totalLabel}
                </th>
                <td className="px-3 py-2.75 text-right whitespace-nowrap">{total}</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </section>
  );
};
