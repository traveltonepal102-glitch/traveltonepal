import { TrailIcon } from "@/components/ui/TrailIcon";
import { localWords } from "@/lib/i18n/localWords";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { HEADING_ROW, OUTLINE_PILL_SM, SECTION, SECTION_TITLE } from "./contentStyles";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";

type TrekRouteMapProps = { name: string; routeMap: NonNullable<HomeTrek["routeMap"]> };

/**
 * "Route map" (design: V2Home `#route`): the trek editor's heading with "Open in Google Maps" at its far end, its line,
 * the Google map of the trail (or of the area), then the printable PDF and the GPS track, each only when the trek has it.
 */
export const TrekRouteMap = async ({ name, routeMap }: TrekRouteMapProps) => {
  const words = (await localWords(SECTION_WORDS)).routeMap;
  const hasFiles = Boolean(routeMap.pdfUrl || routeMap.gpxUrl);

  return (
    <section id="route" aria-labelledby="route-h" className={SECTION}>
      <div className={HEADING_ROW}>
        <h2 id="route-h" className={SECTION_TITLE}>
          {routeMap.heading}
        </h2>
        {routeMap.openUrl && (
          <a href={routeMap.openUrl} target="_blank" rel="noopener noreferrer" className={OUTLINE_PILL_SM}>
            <TrailIcon name="map" size={16} />
            {words.open}
          </a>
        )}
      </div>
      <HeadingLine doc={routeMap.line} className="mt-2 flex flex-col gap-2 text-muted" />
      <div className="mt-3">
        <RouteMapFrame embedUrl={routeMap.embedUrl} title={routeMap.hasTrailLine ? words.trailMap(name) : words.areaMap(name)} hidesTitleBar={routeMap.hasTrailLine} />
      </div>
      {hasFiles && (
        <p className="m-0 mt-2.5 flex flex-wrap gap-2">
          {routeMap.pdfUrl && (
            <a href={routeMap.pdfUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={OUTLINE_PILL_SM}>
              <TrailIcon name="download" size={16} />
              {words.pdf}
            </a>
          )}
          {routeMap.gpxUrl && (
            <a href={routeMap.gpxUrl} download className={OUTLINE_PILL_SM}>
              <TrailIcon name="route" size={16} />
              {words.gpx}
            </a>
          )}
        </p>
      )}
    </section>
  );
};
