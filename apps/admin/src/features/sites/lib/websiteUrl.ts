import "server-only";

import { env } from "@/env";

import type { Site } from "../types";

/** The website's own address without a trailing slash: the main website at WEBSITE_URL, a region website at its address in Sites; null until set up. */
export const websiteUrlOf = (site: Pick<Site, "kind" | "url">) => (site.kind === "main" ? env.WEBSITE_URL : site.url)?.replace(/\/+$/, "") ?? null;
