"use client";

import { useState } from "react";

import { FormSection } from "@/components/ui/FormSection";
import { TextField } from "@/components/ui/TextField";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { NEXT_MONTH_RATING, REGION_LIMITS, SEASONS } from "../../constants";
import type { RegionValues } from "../../types";
import { MonthRatingStrip } from "./MonthRatingStrip";

type MonthsSectionProps = {
  values: RegionValues;
  errors: FieldErrors;
  onEdit: () => void;
};

/** The 12-month strip (click to change a month) and a note per season (design: section "months"). */
export const MonthsSection = ({ values, errors, onEdit }: MonthsSectionProps) => {
  const [ratings, setRatings] = useState(values.monthRatings);

  const cycle = (month: number) => {
    setRatings((current) => current.map((rating, index) => (index === month ? NEXT_MONTH_RATING[rating] : rating)));
    onEdit();
  };

  return (
    <>
      <FormSection
        title="Best months to trek"
        hint="Click a month to switch: Best → Possible → Not ideal. Shown on the region card, the Regions page season chart and the region page. A new trek in this region starts with these months; each trek then has its own."
      >
        <MonthRatingStrip ratings={ratings} onCycle={cycle} name="monthRatings" errorId="month-ratings-error" error={errors.monthRatings} />
      </FormSection>

      <FormSection title="Season notes" hint="One or two lines per season, shown under the month strip on the region page.">
        <div className="grid gap-3 tablet:grid-cols-2">
          {SEASONS.map((season) => (
            <TextField
              key={season.key}
              name={`seasons.${season.key}`}
              label={season.label}
              multiline
              rows={2}
              defaultValue={values.seasons[season.key]}
              error={errors[`seasons.${season.key}`]}
              maxLength={REGION_LIMITS.seasonNote}
            />
          ))}
        </div>
      </FormSection>
    </>
  );
};
