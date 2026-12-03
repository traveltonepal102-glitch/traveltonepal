import Link from "next/link";

import { OtherLanguageLabel } from "@/components/shared/OtherLanguageLabel";

import { formatAltitude, formatDays, formatUsd } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

import type { HomeTrekCard } from "../types";
import { CARD_WORDS } from "../words/cardWords";

const HEAD = "px-4 py-3.5 font-semibold";
const CELL = "px-4 py-3.5";

type CompareTreksProps = { current?: HomeTrekCard; others: readonly HomeTrekCard[] };

/** Treks side by side at a glance: the one on this page, when there is one, first and marked. */
export const CompareTreks = async ({ current, others }: CompareTreksProps) => {
  const language = await currentLanguage();
  const words = CARD_WORDS[language].compare;
  return (
    <div id={current ? "compare" : undefined} className="flex flex-col gap-3">
      <h3>{words.title}</h3>
      <div className="table-scroll relative rounded-[14px] border border-solid border-line">
        <table className="w-full min-w-[720px] border-collapse text-[15px] leading-5.5">
          <thead>
            <tr className="text-left text-eyebrow tracking-[0.06em] text-muted uppercase">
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
                <tr key={trek.slug} className={`border-t border-solid border-line ${isCurrent ? "bg-forest-tint" : ""}`}>
                  <th scope="row" className={`${CELL} text-left font-semibold text-ink`}>
                    <span lang={trek.language === language ? undefined : trek.language}>{trek.name}</span>
                    {!isCurrent && trek.hasPage && <OtherLanguageLabel itemLanguage={trek.language} pageLanguage={language} className="ml-2" />}
                    {isCurrent && <span className="ml-2 rounded-full bg-forest px-2 py-px text-xs leading-4.5 text-snow">{words.thisPage}</span>}
                  </th>
                  <td className={CELL}>{trek.days ? formatDays(trek.days, language) : ""}</td>
                  <td className={CELL}>{trek.difficulty}</td>
                  <td className={CELL}>{trek.maxAltitudeM ? formatAltitude(trek.maxAltitudeM, language) : ""}</td>
                  <td className={`${CELL} font-semibold text-forest`}>{trek.priceFromUsd !== null ? formatUsd(trek.priceFromUsd, language, trek.currency) : words.onRequest}</td>
                  <td className={`${CELL} text-right`}>{!isCurrent && trek.hasPage && <Link href={trek.href} className="font-semibold">{words.view}</Link>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
