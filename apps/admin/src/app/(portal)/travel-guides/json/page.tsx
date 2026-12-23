import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { entryLanguagesOf } from "@/features/json-entry/lib/entryLanguages";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { saveArticleDraftFromJson } from "@/features/travel-guides/actions/saveArticleDraftFromJson";
import { BlogJsonEntry } from "@/features/travel-guides/json-entry/BlogJsonEntry";

export const metadata: Metadata = { title: "Enter a blog post from JSON" };

/** Paste a blog post Claude wrote as JSON, check it, read it through and save it as a new draft (decided 2026-12-23). */
const BlogJsonPage = async () => {
  await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  return <BlogJsonEntry siteName={site.name} languages={entryLanguagesOf(site)} saveAction={saveArticleDraftFromJson.bind(null, site.id)} />;
};

export default BlogJsonPage;
