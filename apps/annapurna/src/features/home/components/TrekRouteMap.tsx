import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";

const MAP_LINK = "inline-flex min-h-11 items-center gap-1.5 font-semibold";

/** The route on a Google map (click to load), with links to open it in Google Maps and to the printable map. */
export const TrekRouteMap = async ({ name, routeMap }: { name: string; routeMap: NonNullable<HomeTrek["routeMap"]> }) => {
  const language = await currentLanguage();
  const routes = routesOf(language);
  const words = TREK_PAGE_WORDS[language].routeMap;
  return (
    <section aria-labelledby="route-map-h" id="route_map" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading id="route-map-h" eyebrow={words.eyebrow} title={routeMap.heading}>
          <HeadingLine doc={routeMap.line} />
        </SectionHeading>
        <div className="flex flex-wrap gap-x-5">
          <a href={routeMap.openUrl} target="_blank" rel="noopener noreferrer" className={MAP_LINK}>
            <TrailIcon name="map" />
            {words.open}
          </a>
          {routeMap.pdfUrl && (
            <a href={routeMap.pdfUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={MAP_LINK}>
              <TrailIcon name="doc" />
              {words.pdf}
            </a>
          )}
          {routeMap.gpxUrl && (
            <a href={routeMap.gpxUrl} download className={MAP_LINK}>
              <TrailIcon name="route" />
              {words.gpx}
            </a>
          )}
        </div>
      </div>
      <RouteMapFrame embedUrl={routeMap.embedUrl} title={words.frameTitle(name)} hidesTitleBar={routeMap.hasTrailLine} />
      <p className="text-sm leading-5 text-muted">
        {words.mapBy}{" "}
        <Link href={routes.privacy} className="underline">
          {words.privacy}
        </Link>
        {words.privacyAfter}
      </p>
    </section>
  );
};
