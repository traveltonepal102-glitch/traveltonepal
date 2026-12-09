import { TextField } from "@/components/ui/TextField";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { REVIEW_LIMITS as LIMIT } from "../../constants";
import type { ReviewBusiness } from "../../types";
import { StepLegend } from "./StepLegend";

type ReviewBusinessFieldsProps = {
  siteName: string;
  /** The saved business; null: none yet. */
  business: ReviewBusiness | null;
  errors: FieldErrors;
};

/** Step 2 of "Reviews on <website>": the website's own business on Google, with its overall rating copied from there. */
export const ReviewBusinessFields = ({ siteName, business, errors }: ReviewBusinessFieldsProps) => (
  <fieldset className="m-0 min-w-0 border-0 p-0">
    <StepLegend step={2} title={`${siteName}'s Google business`}>
      Its rating, “See all reviews” and “Write a review” show above the reviews. Leave it empty if {siteName} has no Google business: then none of them shows.
    </StepLegend>
    <div className="grid gap-3 pl-8 max-tablet:pl-0">
      <TextField
        name="businessName"
        label="Business name"
        defaultValue={business?.name ?? ""}
        placeholder="e.g. Trek Langtang Private Limited"
        maxLength={LIMIT.businessName}
        hint="As Google shows it. Other websites showing this website's reviews say “Review of …” with this name."
        error={errors.businessName}
      />
      <TextField
        name="businessUrl"
        label="Link to its reviews on Google"
        defaultValue={business?.url ?? ""}
        placeholder="https://www.google.com/maps/place/…"
        maxLength={LIMIT.url}
        hint="On Google Maps open the business, then its Reviews tab, and copy the address."
        error={errors.businessUrl}
      />
      <div className="grid grid-cols-2 gap-3">
        <TextField name="rating" label="Overall rating" labelNote="(optional)" placeholder="4.9" inputMode="decimal" defaultValue={business?.rating?.toFixed(1) ?? ""} error={errors.rating} />
        <TextField
          name="reviewCount"
          label="Number of reviews"
          labelNote="(optional)"
          placeholder="37"
          inputMode="numeric"
          defaultValue={business?.reviewCount ? String(business.reviewCount) : ""}
          error={errors.reviewCount}
        />
      </div>
      <p className="m-0 text-caption text-muted-foreground">Copy both numbers from Google, and update them when new reviews come in.</p>
    </div>
  </fieldset>
);
