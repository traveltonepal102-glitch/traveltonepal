import type { SiteImageSource } from "@ttn/site-data/images";
import Link from "next/link";

import { ghostButton } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { routesOf } from "@/lib/routes";

import type { HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { AltitudeProfile } from "./AltitudeProfile";
import { HeadingLine } from "./HeadingLine";
import { RouteMapFrame } from "./RouteMapFrame";
import { SECTION_IDS } from "./sectionIds";
import { TripHeading } from "./TripHeading";

type TrekMapCardProps = Pick<HomeTrek, "name" | "shortName" | "routeMap"> & {
  days: HomeTrek["itinerary"]["days"];
  /** "From the trail": six of the trek's photos with their captions. */
  photos: readonly SiteImageSource[];
};

/**
 * The trip map (design: Home, map and gallery): the Google map of the route with the printable map and the GPS track
 * when the trek has them, the altitude profile drawn from the days, and six photos from the trail.
 */
export const TrekMapCard = async ({ name, shortName, routeMap, days, photos }: TrekMapCardProps) => {
  const language = await currentLanguage();
  const words = SECTION_WORDS[language].map;
  return (
    <section aria-labelledby="map-h" id={SECTION_IDS.route_map} className="card flex flex-col gap-4">
      <TripHeading id="map-h" eyebrow={words.eyebrow} title={routeMap?.heading ?? words.title(shortName)}>
        {routeMap && (
          <div className="mt-2.5 text-[15px] text-muted">
            <HeadingLine doc={routeMap.line} />
          </div>
        )}
      </TripHeading>
      {(routeMap?.pdfUrl || routeMap?.gpxUrl) && (
        <div className="flex flex-wrap gap-2.5">
          {routeMap.pdfUrl && (
            <a href={routeMap.pdfUrl} target="_blank" rel="noopener noreferrer" type="application/pdf" className={`${ghostButton} min-h-10! px-4! text-sm!`}>
              <TrailIcon name="download" size={16} />
              {words.pdf}
            </a>
          )}
          {routeMap.gpxUrl && (
            <a href={routeMap.gpxUrl} download className={`${ghostButton} min-h-10! px-4! text-sm!`}>
              <TrailIcon name="download" size={16} />
              {words.gpx}
            </a>
          )}
        </div>
      )}
      {routeMap && (
        <figure className="m-0 flex flex-col gap-2">
          <RouteMapFrame embedUrl={routeMap.embedUrl} title={words.frameTitle(name)} hidesTitleBar={routeMap.hasTrailLine} />
          <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px] text-muted">
            <span>
              {words.mapBy} (<Link href={routesOf(language).privacy}>{words.privacy}</Link>).
            </span>
            <a href={routeMap.openUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold">
              <TrailIcon name="map" size={16} />
              {words.open}
            </a>
          </figcaption>
        </figure>
      )}
      {days.length > 1 && (
        <>
          <h3 className="mt-3 text-lg! font-bold!">{words.profile}</h3>
          <p className="-mt-2 text-sm text-muted">{words.profileText}</p>
          <AltitudeProfile days={days} />
        </>
      )}
      {photos.length > 0 && (
        <>
          <h3 className="mt-3 text-lg! font-bold!">{words.fromTrail}</h3>
          <ul className="m-0 grid list-none grid-cols-3 gap-2.5 p-0 max-[599px]:grid-cols-2">
            {photos.map((photo) => (
              <li key={photo.src}>
                <figure className="m-0">
                  <div className="relative aspect-4/3 overflow-hidden rounded-[8px] bg-sand">
                    <SiteImage image={photo} sizes="(min-width: 800px) 260px, 50vw" className="object-cover" />
                  </div>
                  {(photo.caption || photo.alt) && <figcaption className="mt-1 text-xs text-muted">{photo.caption || photo.alt}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
