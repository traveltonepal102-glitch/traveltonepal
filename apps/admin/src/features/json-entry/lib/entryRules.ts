import { SLUG_PATTERN } from "@/utils/slugify";

import type { EntryIssue, EntryValues } from "./entryFields";

/** A web address must be lowercase words joined by "-", as the editor's "Web address" field asks. */
export const slugRule =
  (key: string) =>
  (values: EntryValues): EntryIssue[] => {
    const slug = values[key];
    if (typeof slug !== "string" || SLUG_PATTERN.test(slug)) return [];
    return [{ path: [key], message: `use lowercase letters, numbers and "-" only, e.g. "mardi-himal-trek" (it says "${slug}")` }];
  };

/** Two fields given together or not at all (a side trip's name and altitude…). */
export const bothOrNeither =
  (first: string, second: string, message: string) =>
  (values: EntryValues): EntryIssue[] =>
    (values[first] === undefined || values[first] === "") === (values[second] === undefined || values[second] === "") ? [] : [{ path: [values[first] === undefined || values[first] === "" ? first : second], message }];
