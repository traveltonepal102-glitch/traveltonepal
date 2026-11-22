import Link from "next/link";

import { formatAltitude, formatDays, formatUsd } from "@/lib/format";

import type { HomeTrekCard } from "../types";
import { SUBHEADING } from "./contentStyles";

const HEAD = "border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase";
const CELL = "border-0 border-b border-solid border-rule-soft px-3 py-2.75 align-top";

type CompareTreksProps = { current?: HomeTrekCard; others: readonly HomeTrekCard[] };

/** Treks side by side at a glance (design: `.tbl`): the one on this page, when there is one, first and marked. */
export const CompareTreks = ({ current, others }: CompareTreksProps) => (
  <div id={current ? "compare" : undefined} className="flex flex-col gap-2.5">
    <h3 className={SUBHEADING}>Compare at a glance</h3>
    <div className="card table-scroll">
      <table className="w-full min-w-[640px] border-collapse text-[15px] leading-5.5 [&_tbody_tr:last-child>*]:border-b-0">
        <thead>
          <tr>
            <th scope="col" className={HEAD}>Trek</th>
            <th scope="col" className={HEAD}>Days</th>
            <th scope="col" className={HEAD}>Difficulty</th>
            <th scope="col" className={HEAD}>Highest point</th>
            <th scope="col" className={HEAD}>From</th>
            <th scope="col" className={HEAD}>
              <span className="sr-only">Link</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {[...(current ? [current] : []), ...others].map((trek) => {
            const isCurrent = trek.slug === current?.slug;
            return (
              <tr key={trek.slug} className={isCurrent ? "bg-tint" : undefined}>
                <th scope="row" className={`${CELL} text-left font-bold text-night`}>
                  {trek.name}
                  {isCurrent && <span className="ml-2 rounded-full bg-forest px-2 py-px text-xs leading-4.5 text-snow">This page</span>}
                </th>
                <td className={CELL}>{trek.days ? formatDays(trek.days) : ""}</td>
                <td className={CELL}>{trek.difficulty}</td>
                <td className={CELL}>{trek.maxAltitudeM ? formatAltitude(trek.maxAltitudeM) : ""}</td>
                <td className={`${CELL} font-bold text-night`}>{trek.priceFromUsd !== null ? formatUsd(trek.priceFromUsd) : "On request"}</td>
                <td className={`${CELL} text-right`}>
                  {!isCurrent && trek.hasPage && (
                    <Link href={trek.href} className="font-bold">
                      View<span className="sr-only"> the {trek.name}</span>
                    </Link>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);
