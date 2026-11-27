import Link from "next/link";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { ROUTES } from "@/lib/routes";

import type { HomeTrekCard } from "../types";
import { TrekCard } from "./TrekCard";

type OtherTreksProps = { treks: readonly HomeTrekCard[]; eyebrow?: string; title?: string };

/**
 * The website's other treks with a page (the main trek first on a trek's own page), each a card with its photo, facts
 * and price from, in the look of "Read before you go", with "View all treks" to the Treks page. Hidden while there are none.
 */
export const OtherTreks = ({ treks, eyebrow = "More Langtang treks", title = "Other treks we guide" }: OtherTreksProps) => {
  const shown = treks.filter((trek) => trek.hasPage);
  if (shown.length === 0) return null;

  return (
    <section aria-labelledby="other-treks-h" id="other-treks" className="bg-paper">
      <div className="wrap flex flex-col gap-7 pb-[clamp(56px,8vw,96px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <SectionHeading id="other-treks-h" eyebrow={eyebrow} title={title}>
            <p className="text-muted">Every trek is private and starts on the day you choose.</p>
          </SectionHeading>
          <Link href={ROUTES.treks} className="inline-flex min-h-11 items-center gap-1.5 font-bold">
            View all treks
            <TrailIcon name="arrow" size={18} />
          </Link>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5 p-0">
          {shown.map((trek) => (
            <TrekCard key={trek.slug} trek={trek} />
          ))}
        </ul>
      </div>
    </section>
  );
};
