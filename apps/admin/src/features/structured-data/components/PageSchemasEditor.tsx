"use client";

import { Icon } from "@ttn/ui/icon";
import type { ReactNode } from "react";

import { EditorHeader } from "@/components/editor/EditorHeader";
import type { EditorSaveAction } from "@/components/editor/types";
import { useEditorForm } from "@/components/editor/useEditorForm";
import { FormAlert } from "@/components/ui/FormAlert";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";

import type { AutomaticSchema } from "../constants";
import type { SchemaBlock, SchemaPage } from "../types";
import type { CopyFrom } from "./SchemaBlockList";
import { AutomaticSchemasCard } from "./AutomaticSchemasCard";
import { SchemaBlockList } from "./SchemaBlockList";

type PageSchemasEditorProps = {
  action: EditorSaveAction;
  page: SchemaPage;
  blocks: SchemaBlock[];
  automaticSchemas: AutomaticSchema[];
  /** The live page; null when the website address isn't set up. */
  pageUrl: string | null;
  /** Only a Super admin may save. */
  canEdit: boolean;
  /** e.g. "Saved 23 Oct, 11:32". */
  lastSaved?: string;
  /** One tab per language (LanguageTabs); nothing on a website with one language. */
  languageTabs?: ReactNode;
  /** Open in an extra language: its own blocks only (2026-12-12). Undefined in the main language. */
  language?: ExtraLanguage;
};

type ExtraLanguage = {
  /** e.g. "German". */
  name: string;
  /** The page's address in the language, e.g. "/de/ueber-uns"; null when unknown. */
  websitePath: string | null;
  /** False while the page's text isn't published in the language: its blocks wait until it is. */
  isPublished: boolean;
  /** The main language's blocks, offered to start from while this language has none. */
  copyFrom?: CopyFrom;
};

const SECTION = ADMIN_SECTIONS.structuredData;

/** What an extra language's tab means: its own blocks only, written for the page in that language. */
const languageNotice = ({ name, websitePath, isPublished }: ExtraLanguage) => {
  const page = websitePath ? `the ${name} page (${websitePath})` : `the ${name} page`;
  const shows = `${name} pages show only the schemas on this tab, never the main language's. Write their names, descriptions and addresses for ${page}.`;
  return isPublished ? shows : `${shows} The page isn't published in ${name} yet: these schemas appear once it is.`;
};

const Notice = ({ children }: { children: string }) => (
  <p className="m-0 flex items-start gap-2.5 rounded-md bg-brand-tint px-3.5 py-3 text-ink">
    <Icon name="info" size={20} className="flex-none text-brand" />
    {children}
  </p>
);

/**
 * One page's structured data in one language: what the website writes by itself, and the page's own JSON-LD blocks in
 * that language. One Save.
 */
export const PageSchemasEditor = ({ action, page, blocks, automaticSchemas, pageUrl, canEdit, lastSaved, languageTabs, language }: PageSchemasEditorProps) => {
  const form = useEditorForm({ action, firstKey: "schemas", firstSectionWithError: () => undefined, isNew: false, lastSaved });
  const [status, statusTone] = form.saveStatus;

  return (
    <form noValidate onSubmit={form.handleSubmit} onChange={form.markDirty} className="flex max-w-240 flex-col gap-4">
      <fieldset disabled={!canEdit} className="m-0 flex min-w-0 flex-col gap-4 border-0 p-0">
        <EditorHeader
          back={{ href: SECTION.href, label: SECTION.label }}
          title={`${page.name} · structured data`}
          status={status}
          statusTone={statusTone}
          saveLabel="Save"
          isSaving={form.isSaving}
          isDirty={form.isDirty}
          saveState={form.state}
        />
        {languageTabs}
        {form.state.status === "error" && <FormAlert message={form.state.message} />}
        {!canEdit && <Notice>Only a Super admin can change structured data. You can see it here.</Notice>}
        {language && <Notice>{languageNotice(language)}</Notice>}
        {page.offlineNote && <Notice>{`${page.offlineNote}. Its schemas are saved now and appear once the page is on the website.`}</Notice>}
        <AutomaticSchemasCard schemas={automaticSchemas} pageUrl={pageUrl} />
        <SchemaBlockList
          blocks={blocks}
          automaticTypes={automaticSchemas.map((schema) => schema.type)}
          errors={form.errors}
          onEdit={form.markDirty}
          copyFrom={language?.copyFrom}
        />
      </fieldset>
    </form>
  );
};
