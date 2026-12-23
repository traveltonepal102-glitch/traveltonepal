import type { EntryValues } from "@/features/json-entry/lib/entryFields";

import type { readArticleForm } from "../schemas/articleSchema";

type ArticleForm = ReturnType<typeof readArticleForm>;

/**
 * What every language of a guide shares, saved on the guide itself (save_article's p_article, regions and related
 * guides): a translation keeps the main language's. Keep in step with articlesRepository.saveArticle.
 */
const SHARED_KEYS = [
  "slug",
  "topic",
  "status",
  "publishMode",
  "publishedOn",
  "isBigUpdate",
  "isFeatured",
  "startHerePosition",
  "authorId",
  "checkerGuideId",
  "mainTrekId",
  "photoTrekId",
  "coverPhotoId",
  "showSidebar",
  "regionIds",
  "relatedIds",
] as const satisfies readonly (keyof ArticleForm)[];

/** A section's choices that every language shares (article_sections.settings), e.g. a callout's tone. */
const SHARED_SECTION_KEYS = ["tone", "level", "view", "hasRowHeadings"] as const;

const parsedList = (json: string): EntryValues[] => (json ? (JSON.parse(json) as EntryValues[]) : []);

const sharedOf = (section: EntryValues) => Object.fromEntries(SHARED_SECTION_KEYS.filter((key) => key in section).map((key) => [key, section[key]]));

/** Each month's rating is shared, its notes are the language's; none in the main language = none. */
const months = (main: string, other: string) => {
  const [mainMonths, otherMonths] = [parsedList(main), parsedList(other)];
  if (!mainMonths.length) return "";
  return JSON.stringify(mainMonths.map((month, index) => ({ onTheTrail: "", crowds: "", ...otherMonths[index], rating: month.rating })));
};

/**
 * Another language's blog JSON (as a form, toArticleForm) saved onto the guide just added from the main language's
 * (`main`): its words, with the main language's shared values and the saved sections' ids (`sectionIds`, in order),
 * so save_article takes it as a translation. The sections are the same kinds in the same order (readJsonEntries
 * checked it).
 */
export const toArticleTranslationForm = (main: ArticleForm, other: ArticleForm, sectionIds: string[]): ArticleForm => {
  const mainSections = parsedList(main.sections);
  return {
    ...other,
    ...(Object.fromEntries(SHARED_KEYS.map((key) => [key, main[key]])) as Pick<ArticleForm, (typeof SHARED_KEYS)[number]>),
    sections: JSON.stringify(parsedList(other.sections).map((section, index) => ({ ...section, ...sharedOf(mainSections[index] ?? {}), id: sectionIds[index] ?? null }))),
    months: months(main.months, other.months),
  };
};
