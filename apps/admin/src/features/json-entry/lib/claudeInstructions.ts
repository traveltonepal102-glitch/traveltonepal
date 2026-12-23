import { SITE_CURRENCY_LABELS, SITE_LANGUAGE_LABELS } from "@ttn/config/siteLanguage";
import type { SiteCurrency, SiteLanguage } from "@ttn/config/siteLanguage";

import type { EntryField, EntryType } from "./entryFields";
import { allFields } from "./entryFields";

/**
 * `language` and `currency` are the JSON's; `main` is the website's main language and its currency: in another
 * language the JSON is the translation of the main language's.
 */
export type InstructionsContext = { siteName: string; language: SiteLanguage; currency: SiteCurrency; main: { language: SiteLanguage; currency: SiteCurrency } };

const optionList = (field: Extract<EntryField, { kind: "choice" | "choices" }>) => field.options.map((option) => (option.label === option.value ? `"${option.value}"` : `"${option.value}" (${option.label})`)).join(", ");

/** Claude can't count characters exactly: it is asked to aim well under the limit, so a slight miscount still fits. */
const targetOf = (max: number) => Math.floor(max * 0.85);

const lengthText = (max: number) => `HARD LIMIT ${max} characters, aim for ${targetOf(max)} or fewer`;

const kindText = (field: EntryField): string => {
  switch (field.kind) {
    case "text":
      return `text, ${lengthText(field.max)}`;
    case "markdown":
      return `formatted text (see "Formatted text"), ${lengthText(field.max)} of words (formatting marks don't count)`;
    case "number":
      return `whole number from ${field.min} to ${field.max}, no quotes`;
    case "choice":
      return `ONLY one of these values, nothing else: ${optionList(field)}`;
    case "choices":
      return `${field.length ? `list of exactly ${field.length}` : `list of up to ${field.max ?? field.options.length}`}, each ONLY one of these values: ${optionList(field)}`;
    case "yesNo":
      return "true or false";
    case "date":
      return 'date as "YYYY-MM-DD"';
    case "texts":
      return `list of up to ${field.max} texts, each ${lengthText(field.itemMax)}`;
    case "grid":
      return `list of rows (up to ${field.maxRows}), each a list of up to ${field.maxColumns} cell texts, each ${lengthText(field.cellMax)}`;
    case "list":
      return field.length ? `list of exactly ${field.length} ${field.itemName.toLowerCase()} objects` : `list of up to ${field.max} ${field.itemName.toLowerCase()} objects`;
    case "sections":
      return `list of up to ${field.max} section objects, each with a "type" (see "Section types")`;
  }
};

const fieldLines = (fields: readonly EntryField[], indent = ""): string[] =>
  fields.flatMap((field) => {
    const line = `${indent}- "${field.key}"${field.isRequired ? " (required)" : ""}: ${field.label}. ${kindText(field)}.${field.hint ? ` ${field.hint}` : ""}`;
    return field.kind === "list" ? [line, `${indent}  Each ${field.itemName.toLowerCase()} has:`, ...fieldLines(field.fields, `${indent}    `)] : [line];
  });

const sectionLines = (fields: readonly EntryField[]) =>
  fields.flatMap((field) =>
    field.kind === "sections"
      ? [
          "",
          "Section types (the fields each section has besides \"type\"):",
          ...field.sectionKinds.flatMap((kind) => [`- "type": "${kind.type}" (${kind.name})${kind.isOncePerEntry ? ", at most once" : ""}:`, ...fieldLines(kind.fields, "    ")]),
        ]
      : [],
  );

/** In another language than the main one: keep the main language's lists and numbers, translate the words. */
const translationRules = (type: EntryType, { language, currency, main }: InstructionsContext) => {
  if (language === main.language) return [];
  const [languageName, mainName] = [SITE_LANGUAGE_LABELS[language], SITE_LANGUAGE_LABELS[main.language]];
  const prices =
    type.hasPrices && currency !== main.currency
      ? ` Prices are the exception: they are in ${SITE_CURRENCY_LABELS[currency]} here, so give them only from a source in ${SITE_CURRENCY_LABELS[currency]} (never convert them), else leave them out.`
      : "";
  return [
    `9. This is the ${languageName} version of a ${type.noun} that also has a JSON in ${mainName}. If I give you that ${mainName} JSON, translate it: keep exactly the same ${type.sharedLists}, in the same order, keep every number and choice as it is, translate every text, and write a ${languageName} "slug" from the ${languageName} name.${prices}`,
  ];
};

/**
 * The text the data entry person pastes into Claude with their source material: what to do, the rules, every field
 * with its limits (from the same list the admin checks with), and a sample.
 */
export const claudeInstructions = (type: EntryType, context: InstructionsContext) => {
  const { siteName, language, currency } = context;
  const fields = allFields(type);
  const languageName = SITE_LANGUAGE_LABELS[language];
  return [
    `I will give you source material about a ${type.noun} (text from a web page or a document). Turn it into ONE JSON object for the admin of the website "${siteName}", in exactly the format below.`,
    "",
    "Rules:",
    "1. Use only facts from my source material. Never invent prices, altitudes, distances, times, dates, names, permits or reviews. If something isn't in the source, leave its field out.",
    `2. Write every text in ${languageName}. Set "language" to "${language}" and "format" to "${type.format}".`,
    "3. CHARACTER LIMITS ARE HARD LIMITS: the admin refuses the whole JSON if any text is one character too long. Every letter, space and punctuation mark counts. Aim for the lower number given with each field, so the text fits even if your count is a little off. Shorten by rewriting; never cut a sentence off.",
    `4. Prices are per person in ${SITE_CURRENCY_LABELS[currency]}, as whole numbers without a currency sign.`,
    "5. CHOICES ARE CLOSED LISTS: for a field that lists its values (icons, difficulty, meals, months…), copy one of the values in quotes exactly as written. Never make up a value, even one that seems to fit (such as an icon name you know from elsewhere): if none fits well, take the closest one from the list.",
    "6. Use only the fields listed. Never add ids, photos, videos, files or links to other items: those are added later in the admin.",
    "7. Reply with the JSON only: valid JSON (double quotes, no comments, no trailing commas), nothing before or after it.",
    "8. Before you reply, check your JSON field by field: count the characters of every text against its limit and shorten any that are over its lower number, and check every choice against its list. Fix what fails, then reply.",
    ...translationRules(type, context),
    "",
    "Formatted text (fields marked formatted text): paragraphs separated by an empty line (\\n\\n in JSON), \"### \" for a small heading, lines starting with \"- \" or \"1. \" for a list, **bold**, *italic*, [link text](https://example.com) and simple | tables | with a | --- | line under the header row. No other formatting, no HTML, no photos.",
    "",
    "Fields:",
    `- "format" (required): always "${type.format}".`,
    `- "language" (required): "${language}".`,
    ...fieldLines(fields),
    ...sectionLines(fields),
    "",
    `Sample (a real ${type.noun}, shortened; follow its shape, not its words):`,
    JSON.stringify({ ...type.sample, language }, null, 2),
    "",
    "Reminder: every text must stay under its HARD LIMIT (aim for the lower number), every choice must be a value from its list exactly as written, and the reply is the JSON only.",
  ].join("\n");
};
