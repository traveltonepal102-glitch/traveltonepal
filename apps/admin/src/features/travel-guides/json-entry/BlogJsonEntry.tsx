"use client";

import { JsonEntryPage } from "@/features/json-entry/components/JsonEntryPage";
import type { DraftSaveAction } from "@/features/json-entry/lib/draftSave";
import type { EntryLanguage } from "@/features/json-entry/lib/entryLanguages";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";

import { BLOG_ENTRY } from "./blogEntry";

type BlogJsonEntryProps = { siteName: string; languages: EntryLanguage[]; saveAction: DraftSaveAction };

const BACK = { href: ADMIN_SECTIONS.travelGuides.href, label: ADMIN_SECTIONS.travelGuides.label };

/** "Enter a blog post from JSON": the JSON entry page with the blog post's format. */
export const BlogJsonEntry = ({ siteName, languages, saveAction }: BlogJsonEntryProps) => (
  <JsonEntryPage type={BLOG_ENTRY} title="Enter a blog post from JSON" icon="article" back={BACK} siteName={siteName} languages={languages} saveAction={saveAction} />
);
