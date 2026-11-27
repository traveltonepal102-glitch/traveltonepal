import type { SiteImageSource } from "@ttn/site-data/images";
import Image from "next/image";

import { ClampedText } from "@/components/shared/ClampedText";
import { RichText } from "@/components/shared/RichText";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";

import type { HomePoint, HomeTrek } from "../types";

/** The design shows four reasons under the introduction. */
const REASONS_SHOWN = 4;

type TrekOverviewProps = {
  intro: HomeTrek["intro"];
  /** The company's promises (Pages › About): the first four as ticks under the text. */
  promises: readonly HomePoint[];
  /** The photo chosen in the trek editor, else one of the trek's photos. */
  photo?: SiteImageSource;
};

/**
 * The overview (design: Home, "Why Langtang"): the trek editor's introduction, folded after nine lines, the company's
 * promises as orange ticks, and beside them the photo with the red panda and its caption (when it has one).
 */
export const TrekOverview = ({ intro, promises, photo }: TrekOverviewProps) => (
  <section aria-labelledby="intro-h" id="intro" className="flex flex-wrap items-center gap-12">
    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-4.5">
      <SectionHeading id="intro-h" eyebrow="Overview" title={intro.heading} />
      <ClampedText lines={9} className="text-lead">
        <RichText doc={intro.body} className="flex flex-col gap-4" />
      </ClampedText>
      {promises.length > 0 && (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-2.5 p-0">
          {promises.slice(0, REASONS_SHOWN).map((promise) => (
            <li key={promise.title} className="flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-0.75 inline-flex size-5 flex-none items-center justify-center rounded-full bg-panda text-ink">
                <TrailIcon name="check" size={12} className="stroke-[3.5]" />
              </span>
              <span>
                <strong>{promise.title}.</strong> {promise.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
    {photo && (
      <figure className="relative m-0 min-w-0 flex-[1_1_440px]">
        <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-sand">
          <SiteImage image={photo} sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_60%]" />
        </div>
        {photo.caption && (
          <figcaption className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-2.5 rounded-full bg-snow py-2 pr-3.5 pl-2 text-sm leading-5 font-bold">
            <Image src="/brand/red-panda.png" alt="" width={116} height={128} sizes="32px" className="size-8 flex-none object-contain" />
            {photo.caption}
          </figcaption>
        )}
      </figure>
    )}
  </section>
);
