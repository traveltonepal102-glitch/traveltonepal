import { redirectPathKey } from "@ttn/config/redirectPaths";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { requireAdmin } from "@/features/auth/lib/currentAdmin";
import { saveRedirects } from "@/features/redirects/actions/saveRedirects";
import { RedirectsEditor } from "@/features/redirects/components/RedirectsEditor";
import { getRedirects } from "@/features/redirects/services/redirectsRepository";
import { ADMIN_SECTIONS } from "@/features/shell/navigation";
import { getCurrentSite } from "@/features/sites/lib/currentSite";
import { listSchemaPages } from "@/features/structured-data/services/structuredDataRepository";
import { formatDateTime } from "@/utils/formatDateTime";

export const metadata: Metadata = { title: ADMIN_SECTIONS.redirects.label };

/**
 * The redirects of the website "Working on" shows (any admin sees them, a Super admin edits), with the website's pages
 * on its own addresses, so a redirect from a page that is there says it waits for that page.
 */
const RedirectsPage = async () => {
  const admin = await requireAdmin();
  const site = await getCurrentSite();
  if (!site) notFound();
  const [{ redirects, updatedAt }, pages] = await Promise.all([getRedirects(site.id), listSchemaPages(site)]);
  const livePages = pages.filter((page) => !page.offlineNote).map((page) => ({ path: redirectPathKey(page.websitePath), name: page.name }));

  return (
    <RedirectsEditor
      // A different website's redirects are a different form: start it afresh.
      key={site.id}
      action={saveRedirects.bind(null, site.id)}
      siteName={site.name}
      redirects={redirects}
      livePages={livePages}
      canEdit={admin.role === "super_admin"}
      lastSaved={updatedAt ? `Saved ${formatDateTime(updatedAt)} Nepal time` : "No redirects saved yet"}
    />
  );
};

export default RedirectsPage;
