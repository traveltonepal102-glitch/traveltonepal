import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Guard for editors with language tabs (2026-12-03). A tab is a link to the same page with "?lang=", so React keeps the
 * editor mounted: without a key that names the language, its fields, lists and rich text still hold the language it was
 * opened in, and Save then writes that text into the other language (German text overwrote the English trek). Every page
 * that opens an editor in a language must give the editor a key with the language in it.
 */

const APP = path.resolve(import.meta.dirname, "../../app");

const listPages = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listPages(full);
    return entry.name === "page.tsx" ? [full] : [];
  });

const languagePages = listPages(APP).filter((file) => readFileSync(file, "utf8").includes("editorLanguageOf("));

/** Each `action={save….bind(…, language)}` editor element with the key written on it. */
const editorsIn = (source: string) => [...source.matchAll(/<(\w+Editor|\w+Panel)\b([^>]*?)action=\{\w+\.bind\([^)]*\blanguage\)\}/gs)].map((match) => ({ name: match[1], attributes: match[2] }));

describe("editors with language tabs", () => {
  it("are found (the check below looks at something)", () => {
    expect(languagePages.length).toBeGreaterThanOrEqual(5);
  });

  it.each(languagePages.map((file) => [path.relative(APP, file), file]))("%s gives each language its own editor", (_name, file) => {
    const editors = editorsIn(readFileSync(file, "utf8"));
    expect(editors.length).toBeGreaterThan(0);
    for (const editor of editors) expect(editor.attributes, `${editor.name} needs a key with the language`).toMatch(/\bkey=\{[^\n]*\blanguage\b/);
  });
});
