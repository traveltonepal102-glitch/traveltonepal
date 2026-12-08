import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import type { TrailIconName } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import { nightStopsOf } from "../nightStops";
import type { HomeDay, HomeTrek } from "../types";
import { TREK_PAGE_WORDS } from "../words/trekPageWords";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";

type TrekRouteMapProps = { name: string; routeMap: NonNullable<HomeTrek["routeMap"]>; days: readonly HomeDay[] };

type FileLinkProps = { href: string; icon: TrailIconName; label: string; isDownload?: boolean };

/** A link under the map: Google Maps and the PDF open in a new tab, the GPX track downloads. */
const FileLink = ({ href, icon, label, isDownload = false }: FileLinkProps) => (
  <a href={href} {...(isDownload ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })} className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
    <TrailIcon name={icon} size={16} />
    {label}
  </a>
);

/**
 * The route map (design: Main, "route map"): the Google map of the route and, beside it, where the trek sleeps, worked out
 * from the itinerary's days (nights in a row at one place as one line). The files the trek has follow the map.
 */
export const TrekRouteMap = async ({ name, routeMap, days }: TrekRouteMapProps) => {
  const language = await currentLanguage();
  const words = TREK_PAGE_WORDS[language].routeMap;
  const stops = nightStopsOf(days);
  return (
    <section aria-labelledby="route-map-h" id="route_map" className="flex flex-col gap-6">
      <SectionHeading id="route-map-h" eyebrow={words.eyebrow} title={routeMap.heading}>
        <HeadingLine doc={routeMap.line} />
      </SectionHeading>
      <div className={`grid grid-cols-1 items-start gap-6 ${stops.length > 0 ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
        <div className="flex min-w-0 flex-col gap-1">
          <RouteMapFrame embedUrl={routeMap.embedUrl} title={words.frameTitle(name)} hidesTitleBar={routeMap.hasTrailLine} />
          <div className="flex flex-wrap items-center justify-between gap-x-5 text-sm leading-5 text-muted">
            <p className="m-0 py-2">
              {words.mapBy}{" "}
              <Link href={routesOf(language).privacy} className="underline">
                {words.privacy}
              </Link>{" "}
              {words.privacyAfter}
            </p>
            <p className="m-0 flex flex-wrap gap-x-5">
              <FileLink href={routeMap.openUrl} icon="map" label={words.open} />
              {routeMap.pdfUrl && <FileLink href={routeMap.pdfUrl} icon="doc" label={words.pdf} />}
              {routeMap.gpxUrl && <FileLink href={routeMap.gpxUrl} icon="route" label={words.gpx} isDownload />}
            </p>
          </div>
        </div>
        {stops.length > 0 && (
          // Scrolls inside when the list is taller than the map: focusable, so a keyboard can scroll it too.
          <section aria-labelledby="route-stops-h" tabIndex={0} className="max-h-100 overflow-y-auto rounded-lg border border-solid border-line bg-white px-5 py-4.5 max-sm:max-h-80 max-sm:px-4.5">
            <h3 id="route-stops-h" className="mb-1 flex items-center gap-2 text-lg! leading-6!">
              <TrailIcon name="bed" size={20} className="text-rhodo" />
              {words.stops}
            </h3>
            <ol className="m-0 list-none p-0">
              {stops.map((stop) => (
                <li key={stop.firstDay} className="flex items-center gap-3 border-0 border-t border-solid border-line py-2">
                  <span className="w-16 flex-none text-[13px] leading-4 font-semibold text-muted">{words.night(stop.firstDay, stop.lastDay)}</span>
                  <strong className="min-w-0 flex-1 leading-5.5 font-bold text-charcoal">{stop.place}</strong>
                  <span className="flex-none text-sm leading-5 text-muted">{formatAltitude(stop.altitudeM, language)}</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </section>
  );
};
