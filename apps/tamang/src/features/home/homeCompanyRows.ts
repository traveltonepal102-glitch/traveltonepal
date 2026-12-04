import type { SiteLanguage } from "@ttn/config/siteLanguage";
import { titledList } from "@ttn/site-data/aboutRows";
import { coverImage } from "@ttn/site-data/images";
import type { WebAdventureRow, WebAdventureSectionRow, WebSitePageRow } from "@ttn/site-data/database.types";
import { readPoints } from "@ttn/site-data/trekPageJson";

import type { HomeAdventures, HomeCompany } from "./types";
import { ROW_WORDS } from "./words/rowWords";

const textOf = (content: unknown, key: string) => {
  const value = content && typeof content === "object" && key in content ? (content as Record<string, unknown>)[key] : "";
  return typeof value === "string" ? value.trim() : "";
};

/** What every trek says about the company, from Pages › About: the founder's short story and the promises. */
export const toHomeCompany = (about: WebSitePageRow | null, photosBaseUrl: string): HomeCompany => {
  const name = about?.founder_name?.trim();
  const photoId = about?.founder_photo_id;
  const widths = about?.founder_photo_variant_widths;
  const content = about?.content;
  const promises = content && typeof content === "object" && "promises" in content ? content.promises : [];

  return {
    storyTeaser: textOf(content, "storyTeaser"),
    goals: titledList(content && typeof content === "object" && "goals" in content ? content.goals : []).flatMap((goal) => goal.title.trim() || []),
    founder: name
      ? {
          name,
          role: about?.founder_role?.trim() ?? "",
          // The photo's typed alt text, else "name, role" (the story card has no other text for it).
          photo: photoId && widths?.length ? { src: `${photosBaseUrl}/${photoId}`, alt: about?.founder_photo_alt_text?.trim() || [name, about?.founder_role?.trim()].filter(Boolean).join(", "), variantWidths: widths, fileName: about?.founder_photo_file_name || undefined } : undefined,
        }
      : null,
    promisesHeading: textOf(content, "promisesHeading"),
    promisesIntro: textOf(content, "promisesIntro"),
    promises: readPoints(promises),
  };
};

/** The section's words from the admin (blank ones take this design's) and its cards in the admin's order; a card needs a photo. */
export const toHomeAdventures = (section: WebAdventureSectionRow | null, rows: readonly WebAdventureRow[], photosBaseUrl: string, language: SiteLanguage): HomeAdventures => {
  const words = ROW_WORDS[language].adventures;
  return {
    eyebrow: section?.eyebrow.trim() || words.eyebrow,
    heading: section?.heading.trim() || words.heading,
    intro: section?.intro.trim() ?? "",
    askTitle: section?.ask_title.trim() || words.askTitle,
    askText: section?.ask_text.trim() || words.askText,
    cards: rows
      .toSorted((a, b) => a.position - b.position)
      .flatMap((row) => {
        const photo = coverImage(row, photosBaseUrl, row.title, row.photo_alt);
        return photo ? [{ id: row.id, title: row.title.trim(), summary: row.summary.trim(), photo }] : [];
      }),
  };
};
