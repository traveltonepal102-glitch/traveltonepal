import Link from "next/link";

import { ClampedText } from "@/components/shared/ClampedText";
import { buttonClass } from "@/components/ui/buttonStyles";
import { SiteImage } from "@/components/ui/SiteImage";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES } from "@/lib/routes";

import type { HomeCompany } from "../types";
import { SECTION } from "./contentStyles";

/** The founder's short story from Pages › About in a white card, folded behind "Read more", linking to the whole one. Left out until it is written. */
export const FounderStory = ({ company: { storyTeaser, founder } }: { company: HomeCompany }) =>
  storyTeaser && (
    <div id="founder" className={SECTION}>
      <div className="card flex gap-3.5 p-4 [--text-measure:none]">
        <span aria-hidden="true" className="relative inline-flex size-14 flex-none items-center justify-center overflow-hidden rounded-full bg-tint text-forest">
          {founder?.photo ? <SiteImage image={founder.photo} sizes="56px" className="object-cover" /> : <TrailIcon name="users" size={26} />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {/* A label, not a heading: the page's headings are kept for the trek's own sections. */}
          <p className="eyebrow">Our story</p>
          <ClampedText className="text-small" lines={4}>
            <p className="m-0 text-text-soft">{storyTeaser}</p>
          </ClampedText>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {founder && (
              <p className="m-0 text-fine text-muted">
                <strong className="font-bold text-night">{founder.name}</strong>
                {founder.role && ` · ${founder.role}`}
              </p>
            )}
            <Link href={`${ROUTES.about}#story`} className={buttonClass("outline", "small")}>
              Read our story
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
