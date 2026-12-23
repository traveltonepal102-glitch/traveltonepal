import type { EntryType } from "@/features/json-entry/lib/entryFields";

import { BLOG_GROUPS } from "./blogEntryFields";
import { BLOG_RULES, matchMainBlog } from "./blogEntryRules";
import BLOG_SAMPLE from "./blogSample.json";

/**
 * A blog post (travel guide) as JSON (decided 2026-12-23): the blog editor's words and the sections that need no
 * picked item. Ids (author, regions, related guides, treks), photos, videos and files are added in the editor.
 * The sample is Trek Langtang's Melamchi guide, shortened.
 */
export const BLOG_ENTRY: EntryType = {
  format: "ttn-blog/1",
  noun: "blog post",
  groups: BLOG_GROUPS,
  rules: BLOG_RULES,
  sample: BLOG_SAMPLE,
  sharedLists: "sections",
  hasPrices: false,
  matchMain: matchMainBlog,
};
