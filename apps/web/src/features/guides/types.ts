import type { IconName } from "@ttn/ui/icon";

import type { SiteImageSource } from "@/lib/images";

import type { GuideTopicId } from "./topics";

/** What a guide card needs (guideRows, from the database). */
export type GuideSummary = {
  slug: string;
  title: string;
  excerpt: string;
  /** Topic chip, e.g. "Permits". */
  tag: string;
  tagIcon: IconName;
  image: SiteImageSource;
};

/** A guide on the Travel guides page: its topic (which gives the chip) and byline. */
export type TravelGuide = Omit<GuideSummary, "tag" | "tagIcon"> & {
  topic: GuideTopicId;
  /** For compact lists, e.g. "Do you need a guide in Nepal?". */
  shortTitle: string;
  /** Regions the guide is about (REGIONS slugs); empty for a Nepal-wide guide. */
  regionSlugs: readonly string[];
  /** ISO date, e.g. "2026-10-06". */
  publishedOn: string;
  readMinutes: number;
  author: string;
  /** Shown as the big featured story; without one the newest guide is featured. */
  isFeatured?: boolean;
  /** 1–6 in "Start here" (a first trek's reading order), or none. */
  startHerePosition?: number;
  /** Its place among the guides the admin pinned first ("Order on the website"), 0 first; none when not pinned. */
  listPosition?: number;
};
