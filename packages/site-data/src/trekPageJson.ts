import type { IconName } from "@ttn/ui/icon";
import { isRichTextEmpty, richTextDocSchema, richTextImages, richTextToPlainText, toRichTextDoc } from "@ttn/ui/lib/richText";
import type { RichTextDoc } from "@ttn/ui/lib/richText";
import { z } from "zod";

/** Icons each list may use (the admin's choices); anything else shows the list's first icon. */
const BADGE_ICONS = ["route", "nordic_walking", "health_and_safety", "landscape", "groups", "star"] as const satisfies readonly IconName[];
const PACKING_ICONS = ["apparel", "footprint", "backpack", "medical_services", "water_drop", "description"] as const satisfies readonly IconName[];
const KNOW_ICONS = [
  "wb_twilight",
  "cottage",
  "soup_kitchen",
  "emergency",
  "health_and_safety",
  "route",
  "description",
  "payments",
  "groups",
  "backpack",
] as const satisfies readonly IconName[];
const FAQ_ICONS = [
  "info",
  "calendar_month",
  "nordic_walking",
  "fitness_center",
  "wb_twilight",
  "description",
  "payments",
  "event",
  "route",
  "groups",
  "cottage",
  "restaurant",
  "medical_services",
  "backpack",
  "temple_buddhist",
] as const satisfies readonly IconName[];

const text = z.string().trim();
const optionalText = text.catch("");
const iconOf = <T extends readonly [string, ...string[]]>(icons: T) => z.enum(icons).catch(icons[0]);

/**
 * A JSON list from the database, item by item: items that don't fit the schema are left out, so one broken
 * item never empties the whole section. Anything other than a list is an empty list.
 */
const listOf = <T>(value: unknown, item: z.ZodType<T>): T[] =>
  Array.isArray(value) ? value.flatMap((entry) => item.safeParse(entry).data ?? []) : [];

/** Rich text as plain paragraphs (one per paragraph, heading or list), blank ones left out. */
export const paragraphsOf = (value: unknown): string[] => {
  const doc = richTextDocSchema.safeParse(value).data;
  if (!doc) return [];
  return doc.content.flatMap((block) => richTextToPlainText({ type: "doc", content: [block] }).trim() || []);
};

const pointSchema = z.object({ title: text.min(1), text: optionalText });

const photoBadgeSchema = z.object({ label: text.min(1), icon: iconOf(BADGE_ICONS), tone: z.enum(["brand", "green"]).catch("brand") });

const coverSchema = z.object({
  cover_id: z.string().min(1),
  cover_width: z.number(),
  cover_height: z.number(),
  cover_variant_widths: z.array(z.number()),
  cover_file_name: z.string().nullable().catch(null),
  cover_placeholder: z.string().catch(""),
  cover_place: z.string().catch(""),
  cover_alt_text: z.string().catch(""),
  cover_caption: z.string().catch(""),
});

const daySchema = z.object({
  place: optionalText,
  high_place: optionalText,
  title: text.min(1),
  subtitle: optionalText,
  duration: optionalText,
  altitude_m: z.number().int(),
  sleep_altitude_m: z.number().int().nullable().catch(null),
  is_high_point: z.boolean().catch(false),
  description: z.unknown(),
  photo: coverSchema.nullable().catch(null),
  /** The day's region (trek_days.region_id), null = the same as the day before. */
  region_slug: z.string().nullable().catch(null),
});

/** A group price; `price` is in the website's currency (rows from before 2026-11-15 only have `price_usd`). */
const groupPriceSchema = z.preprocess(
  (value) => (value && typeof value === "object" && !("price" in value) ? { ...value, price: (value as { price_usd?: unknown }).price_usd } : value),
  z.object({
    label: text.min(1),
    short_label: text.min(1),
    price: z.number().int().positive(),
    team: optionalText,
    is_default: z.boolean().catch(false),
  }),
);

const packingGroupSchema = z.object({ title: text.min(1), icon: iconOf(PACKING_ICONS), items: z.array(z.unknown()).catch([]) });

const knowTopicSchema = z.object({
  title: text.min(1),
  icon: iconOf(KNOW_ICONS),
  body: z.unknown(),
  note: optionalText,
  photo: coverSchema.nullable().catch(null),
});

const faqGroupSchema = z.object({ title: text.min(1), icon: iconOf(FAQ_ICONS), items: z.array(z.unknown()).catch([]) });

const faqItemSchema = z.object({ question: text.min(1), answer: z.unknown() });

export type TrekDayRow = z.infer<typeof daySchema>;

export const readPoints = (value: unknown) => listOf(value, pointSchema);
export const readPhotoBadges = (value: unknown) => listOf(value, photoBadgeSchema);
export const readDays = (value: unknown) => listOf(value, daySchema);
/** One photo in the cover_* shape (a trek's introduction photo, `web_trek_pages.intro_photo`); null when none or not valid. */
export const readCoverPhoto = (value: unknown) => {
  const parsed = coverSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
};
export const readGroupPrices = (value: unknown) => listOf(value, groupPriceSchema);

export const readPackingGroups = (value: unknown) =>
  listOf(value, packingGroupSchema).flatMap((group) => {
    const items = readPoints(group.items);
    return items.length ? [{ title: group.title, icon: group.icon, items }] : [];
  });

/** True when a text has words or a photo. */
export const hasRichTextContent = (doc: RichTextDoc) => !isRichTextEmpty(doc) || richTextImages(doc.content).length > 0;

/**
 * Field guide topics with their photo row: the text as written (its photos where they were put); a note's own
 * leading "*" is dropped (the page adds one).
 */
export const readKnowTopics = (value: unknown) =>
  listOf(value, knowTopicSchema).flatMap((topic) => {
    const body = toRichTextDoc(topic.body);
    const note = topic.note.replace(/^\*+\s*/, "");
    if (!hasRichTextContent(body) && !note) return [];
    return [{ title: topic.title, icon: topic.icon, body, ...(note ? { note } : {}), photo: topic.photo }];
  });

/** Question topics; a question shows only with an answer. */
export const readFaqGroups = (value: unknown) =>
  listOf(value, faqGroupSchema).flatMap((group) => {
    const items = listOf(group.items, faqItemSchema).flatMap((item) => {
      const answer = paragraphsOf(item.answer).join("\n\n");
      return answer ? [{ question: item.question, answer, body: toRichTextDoc(item.answer) }] : [];
    });
    return items.length ? [{ title: group.title, icon: group.icon, items }] : [];
  });
