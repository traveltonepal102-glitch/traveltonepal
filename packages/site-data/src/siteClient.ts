import { SITE_ID_HEADER } from "@ttn/config/sites";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";
import { createRetryingFetch } from "./retryingFetch";

type SiteClientOptions = { supabaseUrl: string; publishableKey: string; siteId: string };

/**
 * A website's read-only database client: the publishable key reads the "web_" views and nothing else, and the header
 * makes those views return only this website's rows. No sign-in, no cookies, never used in the browser. During a
 * build, a read the busy database timed out is tried again; a visitor's page reads once (`createRetryingFetch`).
 */
export const createSiteClient = ({ supabaseUrl, publishableKey, siteId }: SiteClientOptions) =>
  createClient<Database>(supabaseUrl, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { [SITE_ID_HEADER]: siteId }, fetch: createRetryingFetch() },
  });
