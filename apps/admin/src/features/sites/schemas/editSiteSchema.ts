import { SITE_LANGUAGES } from "@ttn/config/siteLanguage";
import { z } from "zod";

import { readText, switchField } from "@/lib/forms/formFields";

import type { EditSiteValues } from "../types";
import { siteCurrency, siteLanguage, siteName, siteUrl } from "./siteFields";

/** A site's edit form (read with readEditSiteForm). A site goes live only with an address (the database checks the same). */
export const editSiteSchema = z
  .object({
    name: siteName,
    url: siteUrl,
    isLive: switchField,
    // Not sent for a live site: its language and currency are shown, not edited.
    language: siteLanguage.optional(),
    currency: siteCurrency.optional(),
    // "One language" sends no other languages; "Several languages" the ones ticked, each once (a live site also sends the ones it has).
    languageMode: z.enum(["single", "multi"]).catch("single"),
    extraLanguages: z.array(siteLanguage).transform((values) => [...new Set(values)]),
    languageCurrencies: z.partialRecord(siteLanguage, siteCurrency),
  })
  .transform(({ languageMode, ...values }) =>
    languageMode === "single" ? { ...values, extraLanguages: [], languageCurrencies: {} } : values,
  )
  .refine((values) => !values.isLive || values.url !== "", {
    path: ["url"],
    message: "Add the website's address before switching it live.",
  }) satisfies z.ZodType<EditSiteValues, unknown>;

/** The form's FormData as the schema expects it (an off switch sends nothing). */
export const readEditSiteForm = (formData: FormData) => ({
  name: readText(formData, "name"),
  url: readText(formData, "url"),
  isLive: readText(formData, "isLive"),
  language: formData.has("language") ? readText(formData, "language") : undefined,
  currency: formData.has("currency") ? readText(formData, "currency") : undefined,
  languageMode: readText(formData, "languageMode"),
  extraLanguages: formData.getAll("extraLanguages").map(String),
  // One select per other language ("currency_de"), sent only while "Several languages" is chosen.
  languageCurrencies: Object.fromEntries(SITE_LANGUAGES.flatMap((language) => (formData.has(`currency_${language}`) ? [[language, readText(formData, `currency_${language}`)]] : []))),
});
