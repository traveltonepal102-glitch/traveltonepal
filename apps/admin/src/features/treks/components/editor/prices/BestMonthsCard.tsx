"use client";

import { Icon } from "@ttn/ui/icon";
import { useState } from "react";

import { secondaryButton } from "@/components/ui/buttonStyles";
import { FormSection } from "@/components/ui/FormSection";
import { NEXT_MONTH_RATING } from "@/features/regions/constants";
import { MonthRatingStrip } from "@/features/regions/components/editor/MonthRatingStrip";
import type { FieldErrors } from "@/lib/forms/fieldErrors";
import type { MonthRating } from "@/lib/supabase/database.types";

import type { RegionOption } from "../../../types";

type BestMonthsCardProps = {
  /** The trek's saved months; empty on a new trek, which then shows its main region's until one is clicked. */
  monthRatings: MonthRating[];
  /** The main region as picked now (Top of the page); undefined before one is picked. */
  mainRegion: RegionOption | undefined;
  errors: FieldErrors;
  onEdit: () => void;
};

const isSame = (a: readonly MonthRating[], b: readonly MonthRating[]) => a.length === b.length && a.every((rating, month) => rating === b[month]);

/**
 * "Best months for this trek": the trek's own month ratings (decided 2026-12-03), colouring its page's best months
 * and the start dates offered. They start as the main region's; the other regions on the route don't change them.
 * There are no fixed departures: visitors pick any start day.
 */
export const BestMonthsCard = ({ monthRatings, mainRegion, errors, onEdit }: BestMonthsCardProps) => {
  const [own, setOwn] = useState<MonthRating[] | null>(monthRatings.length === 12 ? monthRatings : null);
  const regionRatings = mainRegion?.monthRatings ?? null;
  const ratings = own ?? regionRatings;

  const change = (next: MonthRating[]) => {
    setOwn(next);
    onEdit();
  };
  const cycle = (month: number) => ratings && change(ratings.map((rating, index) => (index === month ? NEXT_MONTH_RATING[rating] : rating)));

  return (
    <FormSection
      title="Best months for this trek"
      hint="Click a month to switch: Best → Possible → Not ideal. Shown in the trek page's best months and the start dates visitors pick from (there are no fixed departures)."
      aside={<span className="rounded-full bg-green-tint px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-whatsapp">Any start day</span>}
    >
      {ratings ? (
        <MonthRatingStrip ratings={ratings} onCycle={cycle} name="monthRating" errorId="trek-month-ratings-error" error={errors.monthRatings} />
      ) : (
        <p className="m-0 text-caption text-muted-foreground">Pick the trek&apos;s main region in Top of the page: its months come first, then change them here.</p>
      )}
      {mainRegion && regionRatings && ratings && !isSame(ratings, regionRatings) && (
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => change(regionRatings)} className={secondaryButton}>
            <Icon name="undo" size={18} />
            Use {mainRegion.name}&apos;s months
          </button>
          <span className="text-caption text-muted-foreground">These months differ from the region&apos;s.</span>
        </div>
      )}
    </FormSection>
  );
};
