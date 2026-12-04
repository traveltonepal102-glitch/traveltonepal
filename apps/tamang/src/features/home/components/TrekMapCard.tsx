import { isRichTextEmpty } from "@ttn/ui/lib/richText";
import Link from "next/link";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";
import { LINE_BUTTON } from "./tripStyles";

type TrekMapCardProps = Pick<HomeTrek, "name" | "routeMap">;

/**
 * The route map (design: Main, map card): the heading with "Download map (PDF)" (and the GPS track) when the trek has
 * them, the trek editor's line under it, then the Google map of the route. Left out without a map.
 */
export const TrekMapCard = async ({ name, routeMap }: TrekMapCardProps) => {
  if (!routeMap) return null;
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].map;
  const files = (routeMap.pdfUrl || routeMap.gpxUrl) && (
    <div className="flex flex-wrap gap-2.5">
      {routeMap.pdfUrl && (
        <a href={routeMap.pdfUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={LINE_BUTTON}>
          {words.pdf}
        </a>
      )}
      {routeMap.gpxUrl && (
        <a href={routeMap.gpxUrl} download className={LINE_BUTTON}>
          {words.gpx}
        </a>
      )}
    </div>
  );

  return (
    <section aria-labelledby="map-h" id={SECTION_IDS.route_map} className="card flex flex-col gap-4">
      <TripHeading id="map-h" eyebrow={words.eyebrow} title={routeMap.heading} action={files || undefined}>
        {!isRichTextEmpty(routeMap.line) && (
          <div className="mt-2.5 text-[15px] text-muted">
            <HeadingLine doc={routeMap.line} />
          </div>
        )}
      </TripHeading>
      <figure className="m-0 flex flex-col gap-2">
        <RouteMapFrame embedUrl={routeMap.embedUrl} title={words.frameTitle(name)} hidesTitleBar={routeMap.hasTrailLine} />
        <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-muted">
          <span>
            {words.mapBy} (<Link href={routesOf(language).privacy}>{words.privacy}</Link>).
          </span>
          <a href={routeMap.openUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
            <TrailIcon name="map" size={16} />
            {words.open}
          </a>
        </figcaption>
      </figure>
    </section>
  );
};
