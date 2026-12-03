import "server-only";
import { cacheLife, cacheTag } from "next/cache";

import { photosPublicBaseUrl } from "@/env";
import { getSitePageRow } from "@/features/site-pages/services/sitePagesRepository";
import { CACHE_TAGS, DATABASE_CACHE_LIFE, createDatabaseClient } from "@/lib/database";
import { currentLanguage } from "@/lib/i18n/currentLanguage";
import { pickLanguage, readLanguagesFor } from "@/lib/i18n/inLanguage";

import { toAboutContent, toTeam } from "../aboutRows";
import type { AboutContent, TeamMember } from "../types";

/** The About page from Pages › About, in the page's language (the main language's while it isn't published in it). Throws on a database error. */
export const getAboutContent = async (): Promise<AboutContent> => {
  const [row, language] = await Promise.all([getSitePageRow("about"), currentLanguage()]);
  return toAboutContent(row, photosPublicBaseUrl, language);
};

/** "Our guides and team": see `toTeam`. Cached, refreshed when a person or a trek is saved; throws when the database can't be read. */
export const listTeam = async (): Promise<TeamMember[]> => {
  "use cache";
  const language = await currentLanguage();
  cacheTag(CACHE_TAGS.pages, CACHE_TAGS.trekkingGuides, CACHE_TAGS.treks);
  cacheLife(DATABASE_CACHE_LIFE);

  const client = createDatabaseClient();
  const [team, guides] = await Promise.all([client.from("web_about_team").select("*").in("locale", readLanguagesFor(language)), client.from("web_trek_guides").select("id")]);
  if (team.error) throw new Error(`Could not load the team: ${team.error.message}`);
  if (guides.error) throw new Error(`Could not load the trek guides: ${guides.error.message}`);
  // One row per person: their words in this language where translated, else the main language's.
  return toTeam(pickLanguage(team.data, language, (member) => `${member.team_group}:${member.id}`), new Set(guides.data.map((guide) => guide.id)), photosPublicBaseUrl);
};
