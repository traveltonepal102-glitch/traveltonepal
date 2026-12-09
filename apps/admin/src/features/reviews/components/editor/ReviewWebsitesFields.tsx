"use client";

import { cn } from "@ttn/ui/lib/utils";
import { useState } from "react";

import { FormGroup } from "@/components/editor/FormGroup";
import { ChoiceChips } from "@/components/ui/ChoiceChips";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { LOADED_WEBSITES_FIELD, trekFieldOf } from "../../schemas/reviewSchema";
import type { ReviewPlacement, ReviewWebsite } from "../../types";

type ReviewWebsitesFieldsProps = {
  websites: ReviewWebsite[];
  /** Where it shows now (a new review: the website being worked on). */
  placements: ReviewPlacement[];
  /** The website "Working on" shows, marked "This website". */
  currentSiteId: string;
  errors: FieldErrors;
  onEdit: () => void;
};

/**
 * "Where it shows": one row per website, ticked when it shows the review (on its home page, about the company), with
 * any number of that website's treks whose pages show it too. Sent as `websites` (the ticked websites) and
 * `trek-<website>` once per trek in the order they were ticked (the first is the review's main trek), from hidden
 * inputs, as the chips sit in A–Z order; an unticked website's treks aren't sent (and come back when it is ticked
 * again). `websitesLoaded` holds where it showed when the form was opened, so the save changes only the websites
 * changed here and keeps what another admin changed meanwhile.
 */
const LINK_BUTTON = "cursor-pointer border-0 bg-transparent p-0 text-caption font-semibold text-brand hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline";

/** The chips' picks in the order they were ticked: the ones kept stay where they were, new ones go last. */
const inTickOrder = (previous: readonly string[], picked: readonly string[]) => [
  ...previous.filter((id) => picked.includes(id)),
  ...picked.filter((id) => !previous.includes(id)),
];

/** The chips' field, kept out of the save: the hidden `trek-<website>` inputs send the picks in order. */
const chipsFieldOf = (siteId: string) => `trek-pick-${siteId}`;

/** "Select all · Clear": ticks every option of a group at once, or none, for quick data entry. */
const AllOrNone = ({ label, isAll, isNone, onPick }: { label: string; isAll: boolean; isNone: boolean; onPick: (isOn: boolean) => void }) => (
  <span className="flex flex-none items-center gap-2" role="group" aria-label={label}>
    <button type="button" onClick={() => onPick(true)} disabled={isAll} className={LINK_BUTTON}>
      Select all
    </button>
    <span aria-hidden="true" className="text-muted-foreground">·</span>
    <button type="button" onClick={() => onPick(false)} disabled={isNone} className={LINK_BUTTON}>
      Clear
    </button>
  </span>
);

export const ReviewWebsitesFields = ({ websites, placements, currentSiteId, errors, onEdit }: ReviewWebsitesFieldsProps) => {
  const [ticked, setTicked] = useState(() => new Set(placements.map((item) => item.siteId)));
  const [trekIds, setTrekIds] = useState<Record<string, string[]>>(() => Object.fromEntries(placements.map((item) => [item.siteId, item.trekIds])));
  /** Bumped when "Select all"/"Clear" sets a website's treks, so its chips start again from the new choice. */
  const [chipsVersion, setChipsVersion] = useState<Record<string, number>>({});

  const toggle = (siteId: string, isOn: boolean) => {
    setTicked((current) => {
      const next = new Set(current);
      if (isOn) next.add(siteId);
      else next.delete(siteId);
      return next;
    });
    onEdit();
  };

  const pickTreks = (siteId: string, values: string[]) => {
    setTrekIds((current) => ({ ...current, [siteId]: inTickOrder(current[siteId] ?? [], values) }));
    onEdit();
  };

  /** How many of the website's treks are picked (a trek deleted since isn't counted). */
  const pickedCount = (website: ReviewWebsite) => website.treks.filter((trek) => trekIds[website.id]?.includes(trek.id)).length;

  const pickAllWebsites = (isOn: boolean) => {
    setTicked(new Set(isOn ? websites.map((website) => website.id) : []));
    onEdit();
  };

  const pickAllTreks = (website: ReviewWebsite, isOn: boolean) => {
    pickTreks(website.id, isOn ? website.treks.map((trek) => trek.id) : []);
    setChipsVersion((current) => ({ ...current, [website.id]: (current[website.id] ?? 0) + 1 }));
  };

  return (
    <FormGroup title="Where it shows">
      <input type="hidden" name={LOADED_WEBSITES_FIELD} value={JSON.stringify(placements)} />
      <p className="m-0 text-caption text-muted-foreground">
        Reviews are shared by every website: tick each one that shows it. A website shows it on its home page (about the company), and on the page of every trek you pick for it.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-caption font-semibold text-ink">
          On {ticked.size} of {websites.length} websites
        </span>
        <AllOrNone label="All websites" isAll={ticked.size === websites.length} isNone={ticked.size === 0} onPick={pickAllWebsites} />
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {websites.map((website) => {
          const isOn = ticked.has(website.id);
          return (
            <li key={website.id} className={cn("flex flex-col gap-3 rounded-lg border border-solid p-2.5", isOn ? "border-brand/40 bg-brand-tint/40" : "border-border")}>
              <label className="flex min-w-0 cursor-pointer items-center gap-2.5">
                <input type="checkbox" name="websites" value={website.id} checked={isOn} onChange={(event) => toggle(website.id, event.target.checked)} className="size-4 flex-none accent-brand" />
                <span className="min-w-0 truncate font-semibold text-ink">{website.name}</span>
                {website.id === currentSiteId && <span className="flex-none rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-text">This website</span>}
              </label>
              {isOn &&
                (website.treks.length > 0 ? (
                  <div className="flex flex-col gap-1.5 pl-6.5">
                    <ChoiceChips
                      key={chipsVersion[website.id] ?? 0}
                      legend="About the company, and also on these trek pages"
                      name={chipsFieldOf(website.id)}
                      type="checkbox"
                      options={website.treks.map((trek) => ({ value: trek.id, label: trek.name }))}
                      defaultValues={trekIds[website.id] ?? []}
                      onChange={(values) => pickTreks(website.id, values)}
                      error={errors[trekFieldOf(website.id)]}
                    />
                    {(trekIds[website.id] ?? []).map((trekId) => (
                      <input key={trekId} type="hidden" name={trekFieldOf(website.id)} value={trekId} />
                    ))}
                    <AllOrNone
                      label={`All treks of ${website.name}`}
                      isAll={pickedCount(website) === website.treks.length}
                      isNone={pickedCount(website) === 0}
                      onPick={(isOn) => pickAllTreks(website, isOn)}
                    />
                  </div>
                ) : (
                  <p className="m-0 pl-6.5 text-caption text-muted-foreground">About the company (this website has no treks yet).</p>
                ))}
            </li>
          );
        })}
      </ul>
    </FormGroup>
  );
};
