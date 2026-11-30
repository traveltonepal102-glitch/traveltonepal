import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";

type TrekTopProps = {
  trek: HomeTrek;
  /** The H1: Pages › Home's on the home page, the trek's headline on its own page. */
  heading: string;
};

/**
 * The title block (design: Home, under the header): where the page sits and the season, the H1, then the trek's facts
 * in a row with their icons, each left out while the trek editor leaves it blank.
 */
export const TrekTop = async ({ trek, heading }: TrekTopProps) => {
  const language = await currentLanguage();
  const words = TREK_PAGE_WORDS[language].top;
  const routes = routesOf(language);
  const { daysText, grade, maxAltitude, route, season, bestSeason } = trek.top;
  const facts: { icon: TrailIconName; text: string }[] = [
    { icon: "calendar", text: daysText },
    { icon: "trend", text: grade },
    { icon: "mountain", text: maxAltitude && words.maxAltitude(maxAltitude) },
    { icon: "sun", text: bestSeason && words.bestWindow(bestSeason) },
    { icon: "route", text: route && words.route(route) },
  ];

  return (
    <div className="wrap pt-7">
      <div className="flex flex-wrap items-center justify-between gap-4 text-[13px]">
        <Breadcrumbs items={[{ label: words.home, href: routes.home }, { label: words.treks, href: routes.treks }, { label: trek.name }]} />
        <span className="pill bg-leaf text-leaf-ink">
          <span aria-hidden="true" className="size-2 flex-none rounded-full bg-leaf-ink" />
          {season ? words.seasonOpen(season) : words.anyDate}
        </span>
      </div>
      <h1 className="mt-5.5 text-[clamp(32px,4.4vw,46px)]! leading-[1.08]! font-extrabold!">{heading}</h1>
      <ul className="m-0 mt-4 flex list-none flex-wrap gap-x-6.5 gap-y-2.5 p-0 text-[15px] leading-[1.4] font-medium">
        {facts
          .filter((fact) => fact.text)
          .map((fact) => (
            <li key={fact.icon} className="inline-flex items-center gap-2">
              <TrailIcon name={fact.icon} size={18} className="text-rust" />
              {fact.text}
            </li>
          ))}
      </ul>
    </div>
  );
};
