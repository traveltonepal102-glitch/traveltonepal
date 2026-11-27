import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { quietButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { formatAltitude } from "@/lib/format";
import { ROUTES } from "@/lib/routes";

import type { HomeDay, HomeTrek } from "../types";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";

type TrekRouteMapProps = { name: string; routeMap: NonNullable<HomeTrek["routeMap"]>; days: readonly HomeDay[] };

/** The nights, from the itinerary: an orange dot where you sleep, a mahogany one with the day's high point. */
const Stops = ({ days }: { days: readonly HomeDay[] }) => (
  <ol className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px]">
    {days.map((day) => (
      <li key={day.number} className="flex items-start gap-3">
        <span aria-hidden="true" className="mt-1 size-3.5 flex-none rounded-full border-2 border-solid border-ink bg-panda" />
        <span className="leading-5.5">
          <span className="sr-only">Night {day.number}: </span>
          <strong>{day.place || day.topPlace}</strong> <span className="text-muted">{formatAltitude(day.nightAltitudeM)}</span>
          {day.altitudeM > day.nightAltitudeM && day.topPlace && (
            <span className="block text-[13px] text-mahogany">
              Day hike to {day.topPlace}, {formatAltitude(day.altitudeM)}
            </span>
          )}
        </span>
      </li>
    ))}
  </ol>
);

/**
 * The route (design: Home, "Route"): the heading, its line from the trek editor and the nights from the itinerary beside
 * the Google map of the route, with the printable map and the GPS track when the trek has them.
 */
export const TrekRouteMap = ({ name, routeMap, days }: TrekRouteMapProps) => (
  <section aria-labelledby="route-map-h" id="route_map" className="flex flex-wrap items-center gap-10">
    <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
      <SectionHeading id="route-map-h" eyebrow="Route" title={routeMap.heading}>
        <div className="text-muted">
          <HeadingLine doc={routeMap.line} />
        </div>
      </SectionHeading>
      {days.length > 0 && <Stops days={days} />}
      {(routeMap.pdfUrl || routeMap.gpxUrl) && (
        <div className="actions">
          {routeMap.pdfUrl && (
            <a href={routeMap.pdfUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={quietButton}>
              <TrailIcon name="doc" size={18} />
              Download PDF map
            </a>
          )}
          {routeMap.gpxUrl && (
            <a href={routeMap.gpxUrl} download className={quietButton}>
              <TrailIcon name="route" size={18} />
              GPS track (GPX)
            </a>
          )}
        </div>
      )}
    </div>
    <figure className="m-0 flex min-w-0 flex-[2_1_600px] flex-col gap-2 rounded-lg bg-mist p-4.5">
      <RouteMapFrame embedUrl={routeMap.embedUrl} title={`Google map of the ${name}`} hidesTitleBar={routeMap.hasTrailLine} />
      <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-muted">
        <span>
          Map by Google Maps (
          <Link href={ROUTES.privacy} className="text-glacier-deep">
            privacy
          </Link>
          ).
        </span>
        <a href={routeMap.openUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-glacier-deep">
          <TrailIcon name="map" size={16} />
          Open in Google Maps
        </a>
      </figcaption>
    </figure>
  </section>
);
