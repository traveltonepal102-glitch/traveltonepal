import { REDIRECT_LIMITS, isRedirectFromPath, isRedirectTarget, redirectPathKey } from "@ttn/config/redirectPaths";
import { z } from "zod";

import { readList } from "@/lib/forms/formFields";

import { REDIRECT_FIELDS } from "../constants";
import { findCircle, toOldPath, toTarget } from "../lib/redirectInput";
import type { Redirect } from "../types";

const fromPath = z
  .string()
  .transform(toOldPath)
  .pipe(
    z
      .string()
      .min(1, "Enter the old address, like /home-page.")
      .refine((path) => path !== "/", "The home page can't be redirected: it is always the website's main page.")
      .refine(isRedirectFromPath, `Use an address of this website, like /home-page (up to ${REDIRECT_LIMITS.fromPath} characters).`),
  );

const toPath = (websiteUrl: string | null) =>
  z
    .string()
    .transform((input) => toTarget(input, websiteUrl))
    .pipe(
      z
        .string()
        .min(1, "Enter where it leads, like /treks.")
        .refine(isRedirectTarget, "Start with / for a page of this website (/treks), or with https:// for another website."),
    );

/**
 * A website's redirects as the form sends them (read with readRedirectsForm), checked again on the server. Old
 * addresses are kept the way the websites look them up; a whole address of the website itself becomes its path.
 * Refused: the same old address twice, an address leading to itself, and redirects that lead round in a circle.
 */
export const redirectsSchema = (websiteUrl: string | null) =>
  z
    .object({
      redirects: z
        .array(z.object({ fromPath, toPath: toPath(websiteUrl), isPermanent: z.string().transform((kind) => kind !== "temporary") }))
        .max(REDIRECT_LIMITS.perSite, `Keep ${REDIRECT_LIMITS.perSite} redirects or fewer on one website.`),
    })
    .superRefine(({ redirects }, context) => {
      const firstRow = new Map<string, number>();
      redirects.forEach((redirect, index) => {
        const earlier = firstRow.get(redirect.fromPath);
        if (earlier !== undefined) {
          context.addIssue({ code: "custom", path: ["redirects", index, "fromPath"], message: `This old address is already in the list (redirect ${earlier + 1}).` });
        } else {
          firstRow.set(redirect.fromPath, index);
        }
        if (redirect.toPath.startsWith("/") && redirectPathKey(redirect.toPath) === redirect.fromPath) {
          context.addIssue({ code: "custom", path: ["redirects", index, "toPath"], message: "An address can't lead to itself." });
        }
      });
      const circle = findCircle(redirects);
      if (circle !== null && redirectPathKey(redirects[circle]?.toPath ?? "") !== redirects[circle]?.fromPath) {
        context.addIssue({
          code: "custom",
          path: ["redirects", circle, "toPath"],
          message: "This leads back here through the other redirects, so visitors would go round in circles. Point one of them at a page.",
        });
      }
    }) satisfies z.ZodType<{ redirects: Redirect[] }, unknown>;

/** The form's FormData as the schema expects it. */
export const readRedirectsForm = (formData: FormData) => {
  const froms = readList(formData, REDIRECT_FIELDS.from);
  const tos = readList(formData, REDIRECT_FIELDS.to);
  const kinds = readList(formData, REDIRECT_FIELDS.kind);
  return { redirects: froms.map((from, index) => ({ fromPath: from, toPath: tos[index] ?? "", isPermanent: kinds[index] ?? "permanent" })) };
};
