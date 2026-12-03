import type { ReactNode } from "react";

import { localWords } from "@/lib/i18n/localWords";

import { SECTION_WORDS } from "../words/sectionWords";
import { SECTION } from "./contentStyles";

/**
 * "Useful information" (design: Good to know): one section of bordered accordions. Its topics are the trek's own
 * blocks (TrekSuitability, TrekPacking, TrekFieldGuide), each rendering its accordion(s), in the trek's order: render
 * it only around the ones the trek shows.
 */
export const UsefulInformation = async ({ children }: { children: ReactNode }) => (
  <section id="know" aria-labelledby="know-h" className={SECTION}>
    <h2 id="know-h" className="section-heading">
      {(await localWords(SECTION_WORDS)).useful}
    </h2>
    {children}
  </section>
);
