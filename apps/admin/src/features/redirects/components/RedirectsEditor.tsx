"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";

import { SAVE_STATUS_DOT } from "@/components/editor/EditorHeader";
import type { EditorSaveAction } from "@/components/editor/types";
import { useEditorForm } from "@/components/editor/useEditorForm";
import { primaryButton } from "@/components/ui/buttonStyles";
import { FormAlert } from "@/components/ui/FormAlert";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";

import type { LivePage, Redirect } from "../types";
import { RedirectList } from "./RedirectList";

type RedirectsEditorProps = {
  action: EditorSaveAction;
  /** The website they belong to, e.g. "Trek Langtang". */
  siteName: string;
  redirects: Redirect[];
  livePages: LivePage[];
  /** Only a Super admin may save. */
  canEdit: boolean;
  /** e.g. "Saved 23 Oct, 11:32". */
  lastSaved?: string;
};

const SECTION = ADMIN_SECTIONS.redirects;

const RULES = [
  "A page that exists always wins: a redirect only works for an address where the website has no page.",
  "Send each old page to the page closest to it: Google treats many old pages sent to the home page as missing pages.",
  "Permanent (301) for a page that moved for good: Google moves its ranking to the new address. For a while (302) keeps it on the old one.",
];

/** Redirects: the website's old addresses and where they lead now, as WordPress's "Redirection". One form, one Save. */
export const RedirectsEditor = ({ action, siteName, redirects, livePages, canEdit, lastSaved }: RedirectsEditorProps) => {
  const form = useEditorForm({ action, firstKey: "redirects", firstSectionWithError: () => undefined, isNew: false, lastSaved });
  const [status, statusTone] = form.saveStatus;

  return (
    <form noValidate onSubmit={form.handleSubmit} onChange={form.markDirty} className="flex max-w-240 flex-col gap-5">
      <div className="flex flex-wrap items-start gap-3.5">
        <span className="inline-flex size-12 flex-none items-center justify-center rounded-lg bg-brand-tint text-brand">
          <Icon name={SECTION.icon} size={26} />
        </span>
        <div className="min-w-60 flex-1">
          <h1 className="m-0 font-display text-[28px] leading-tight font-extrabold text-ink max-tablet:text-[22px]">{SECTION.label}</h1>
          <p className="m-0 mt-1 max-w-195 text-muted-foreground">{SECTION.summary} These are {siteName}’s: each website has its own.</p>
        </div>
        {canEdit && (
          <div className="flex flex-col items-end gap-1.5 max-tablet:w-full max-tablet:items-stretch">
            <button type="submit" disabled={form.isSaving} className={cn(primaryButton, "disabled:cursor-wait disabled:opacity-70")}>
              {form.isSaving ? "Saving…" : "Save redirects"}
            </button>
            <p role="status" className="m-0 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span aria-hidden="true" className={cn("size-2 flex-none rounded-full", SAVE_STATUS_DOT[statusTone])} />
              {status}
            </p>
          </div>
        )}
      </div>
      {form.state.status === "error" && <FormAlert message={form.state.message} />}
      {!canEdit && (
        <p className="m-0 flex items-start gap-2.5 rounded-md bg-brand-tint px-3.5 py-3 text-ink">
          <Icon name="info" size={20} className="flex-none text-brand" />
          Only a Super admin can change redirects. You can see them here.
        </p>
      )}
      <ul className="m-0 flex flex-col gap-1.5 rounded-md bg-brand-tint px-3.5 py-3 pl-8 text-body-sm text-ink">
        {RULES.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
      <fieldset disabled={!canEdit} className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
        <RedirectList redirects={redirects} livePages={livePages} errors={form.errors} onEdit={form.markDirty} />
      </fieldset>
    </form>
  );
};
