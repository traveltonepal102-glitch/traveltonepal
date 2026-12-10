"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";

import { SelectField } from "@/components/ui/SelectField";
import { TextField } from "@/components/ui/TextField";

import { REDIRECT_FIELDS, REDIRECT_KINDS } from "../constants";
import type { LivePage } from "../types";

const iconButton =
  "m-0 mt-1 inline-flex size-8.5 flex-none cursor-pointer items-center justify-center rounded-sm border border-solid border-transparent bg-transparent text-text hover:border-input hover:bg-surface hover:text-danger focus-visible:outline-2 focus-visible:outline-ring max-tablet:mt-0 max-tablet:self-end";

type RedirectRowFieldsProps = {
  number: number;
  /** Filtered out by the search: still in the form, so it is saved too. */
  isHidden: boolean;
  fromPath: string;
  toPath: string;
  isPermanent: boolean;
  /** The page the website shows at the old address, if any: the redirect waits while it is there. */
  livePage: LivePage | undefined;
  errors: { fromPath?: string; toPath?: string };
  onChange: (change: { fromPath?: string; toPath?: string }) => void;
  onRemove: () => void;
};

/** One redirect: the old address, where it leads, and whether it is permanent. */
export const RedirectRowFields = ({ number, isHidden, fromPath, toPath, isPermanent, livePage, errors, onChange, onRemove }: RedirectRowFieldsProps) => (
  <li className={cn("flex flex-col gap-1.5 border-0 border-b border-solid border-border pb-3 last:border-b-0 last:pb-0", isHidden && "hidden")}>
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_11rem_auto] items-start gap-2 max-tablet:grid-cols-1">
      <TextField
        name={REDIRECT_FIELDS.from}
        label={`Redirect ${number}: old address`}
        isLabelHidden
        value={fromPath}
        onValueChange={(value) => onChange({ fromPath: value })}
        error={errors.fromPath}
        placeholder="/old-page"
      />
      <Icon name="arrow_forward" size={20} className="mt-2.5 text-muted-foreground max-tablet:hidden" />
      <TextField
        name={REDIRECT_FIELDS.to}
        label={`Redirect ${number}: leads to`}
        isLabelHidden
        value={toPath}
        onValueChange={(value) => onChange({ toPath: value })}
        error={errors.toPath}
        placeholder="/new-page or https://…"
      />
      <SelectField
        name={REDIRECT_FIELDS.kind}
        label={`Redirect ${number}: kind`}
        isLabelHidden
        options={[...REDIRECT_KINDS]}
        defaultValue={isPermanent ? "permanent" : "temporary"}
      />
      <button type="button" className={iconButton} aria-label={`Remove redirect ${number}`} onClick={onRemove}>
        <Icon name="delete" size={18} />
      </button>
    </div>
    {livePage && (
      <p className="m-0 flex items-start gap-1.5 text-xs text-saffron-ink">
        <Icon name="warning" size={16} className="flex-none" />
        This is the address of “{livePage.name}”. While that page is on the website, visitors see the page, not this redirect.
      </p>
    )}
  </li>
);
