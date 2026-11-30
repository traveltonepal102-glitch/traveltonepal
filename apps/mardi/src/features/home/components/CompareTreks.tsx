import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";
import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeTrekCard } from "../types";
import { BLOCK_WORDS } from "../words/blockWords";
import { SUBHEADING } from "./contentStyles";

const HEAD = "border-0 border-b border-solid border-rule bg-shade px-3 py-2.5 text-left text-xs leading-4 font-bold tracking-[0.06em] text-label uppercase";
const CELL = "border-0 border-b border-solid border-rule-soft px-3 py-2.75 align-top";

type CompareTreksProps = { current?: HomeTrekCard; others: readonly HomeTrekCard[] };

/**
 * Treks side by side at a glance (design: `.tbl`): the one on this page, when there is one, first and marked. Numbers in
 * the page's language, each price in its trek's currency; a trek not translated yet says so.
 */
export const CompareTreks = async ({ current, others }: CompareTreksProps) => {
  const language = await currentLanguage();
  const words = BLOCK_WORDS[language].compare;
  return (
    <div id={current ? "compare" : undefined} className="flex flex-col gap-2.5">
      <h3 className={SUBHEADING}>{words.title}</h3>
      <div className="card table-scroll">
        <table className="w-full min-w-[640px] border-collapse text-[15px] leading-5.5 [&_tbody_tr:last-child>*]:border-b-0">
          <thead>
            <tr>
              <th scope="col" className={HEAD}>{words.trek}</th>
              <th scope="col" className={HEAD}>{words.days}</th>
              <th scope="col" className={HEAD}>{words.difficulty}</th>
              <th scope="col" className={HEAD}>{words.highestPoint}</th>
              <th scope="col" className={HEAD}>{words.from}</th>
              <th scope="col" className={HEAD}>
                <span className="sr-only">{words.link}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {[...(current ? [current] : []), ...others].map((trek) => {
              const isCurrent = trek.slug === current?.slug;
              return (
                <tr key={trek.slug} className={isCurrent ? "bg-tint" : undefined}>
                  <th scope="row" className={`${CELL} text-left font-bold text-night`}>
                    <span lang={trek.language === language ? undefined : trek.language}>{trek.name}</span>
                    {!isCurrent && trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="ml-2" />}
                    {isCurrent && <span className="ml-2 rounded-full bg-forest px-2 py-px text-xs leading-4.5 text-snow">{words.thisPage}</span>}
                  </th>
                  <td className={CELL}>{trek.days ? formatDays(trek.days, language) : ""}</td>
                  <td className={CELL}>{trek.difficulty}</td>
                  <td className={CELL}>{trek.maxAltitudeM ? formatAltitude(trek.maxAltitudeM, language) : ""}</td>
                  <td className={`${CELL} font-bold text-night`}>{trek.priceFromUsd !== null ? formatUsd(trek.priceFromUsd, language, trek.currency) : words.onRequest}</td>
                  <td className={`${CELL} text-right`}>
                    {!isCurrent && trek.hasPage && (
                      <Link href={trek.href} className="font-bold">
                        {words.view}
                        <span className="sr-only">{words.viewTrek(trek.name)}</span>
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
};
