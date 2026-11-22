import type { HomeSectionKey, HomeTrek, PlacedPhoto } from "./types";

/** The trek's topics that "Useful information" gathers as accordions (design: Good to know). */
export type UsefulTopic = "suitability" | "packing" | "field_guide";

/** A section of the trek's own that is a block of the column on its own. */
export type ColumnSection = Exclude<HomeSectionKey, "intro" | "highlights" | UsefulTopic | "why_book" | "consultation" | "booking_cta">;

/**
 * A block of the trek page's left column (design: V2Home): "Trip overview" (the introduction with the highlights under
 * it), "Useful information" (its topics in the trek's order), or one of the trek's other sections.
 */
export type TrekBlock = { kind: "overview"; hasHighlights: boolean } | { kind: "useful"; topics: UsefulTopic[] } | { kind: "section"; key: ColumnSection };

type PageContent = { hasReviews: boolean; hasStory: boolean };

const USEFUL_TOPICS: readonly string[] = ["suitability", "packing", "field_guide"] satisfies UsefulTopic[];

const isUsefulTopic = (section: HomeSectionKey): section is UsefulTopic => USEFUL_TOPICS.includes(section);

/**
 * Sections the column leaves out: "Why book with us" is the strip as wide as the page after it (`showsWhyBook`), and the
 * board has no separate "ask us" card or closing band (the booking card beside the column has both ways to ask).
 */
const OUTSIDE_COLUMN: readonly HomeSectionKey[] = ["why_book", "consultation", "booking_cta"];

/**
 * The trek page's column in the trek's own order, only what has something to show: the reviews and the founder's
 * story when the website has them, and the months when all twelve are rated (the booking card has the prices). The
 * overview takes the highlights under it and stands where the first of the two is; "Useful information" stands where
 * its last topic is (by default after the trek's own sections, as in the design; "Is it for you?" comes early in the
 * editor's default order).
 */
export const columnBlocks = (trek: Pick<HomeTrek, "sections" | "months">, { hasReviews, hasStory }: PageContent): TrekBlock[] => {
  const isShown: Partial<Record<HomeSectionKey, boolean>> = { reviews: hasReviews, founder: hasStory, pricing: trek.months !== null };
  const sections = trek.sections.filter((section) => (isShown[section] ?? true) && !OUTSIDE_COLUMN.includes(section));
  const hasHighlights = sections.includes("highlights");
  const topics = sections.filter(isUsefulTopic);

  return sections.flatMap((section): TrekBlock[] => {
    if (section === "intro" || section === "highlights") return section === sections.find((key) => key === "intro" || key === "highlights") ? [{ kind: "overview", hasHighlights }] : [];
    if (isUsefulTopic(section)) return section === topics.at(-1) ? [{ kind: "useful", topics }] : [];
    return [{ kind: "section", key: section as ColumnSection }];
  });
};

/** "Why book with Mardi Trekking" (the strip after the column): when the trek shows it and the website has promises. */
export const showsWhyBook = (trek: Pick<HomeTrek, "sections">, hasPromises: boolean) => hasPromises && trek.sections.includes("why_book");

/** The photos of the mosaic at the top: the page's photo first (the large one), then the trek's others in order. */
export const mosaicPhotosOf = (photos: readonly PlacedPhoto[], mainPhoto: PlacedPhoto | undefined): PlacedPhoto[] =>
  mainPhoto ? [mainPhoto, ...photos.filter((photo) => photo.src !== mainPhoto.src)] : [...photos];
