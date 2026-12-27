import { NO_HTML_LIMITED_BOTS } from "@ttn/config/htmlLimitedBots";
import { VARIANT_WIDTHS } from "@ttn/ui/lib/photos";
import type { NextConfig } from "next";

import { languageNextConfig } from "@ttn/site-data/i18n/siteRoutes";

import { SITE_ROUTES } from "./src/lib/routes";

// Sent with every page (the same rules as Travel To Nepal's website). Pages are built ahead, so the
// Content-Security-Policy leaves scripts alone and closes only what no page needs.
const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/**
 * treklangtang.com's old WordPress addresses (2026-11-27): this website replaces it on the same domain, so every page
 * Google knows keeps working. Blog posts kept their addresses, "/" at the end included ("/langtang-trek-difficulty/",
 * `trailingSlash` below). The exact old addresses ("/about-trek-langtang/", "/trips/"…) are in admin › Redirects since
 * 2026-12-10 (migration 20261210100000); only these patterns, which the admin's exact addresses can't express, stay
 * here. Next first moves an address without "/" to the one with it, so the patterns are written that way.
 */
const WORDPRESS_REDIRECTS = [
  ["/category/:path*/", "/blogs/"],
  ["/tag/:path*/", "/blogs/"],
  ["/author/:path*/", "/about/"],
] as const;

/**
 * Several languages on one website (2026-11-29), from the shared language base: every page is under `app/[lang]`; the
 * main language keeps its plain addresses ("/about/" is served by `/en/about/`, and `/en/…` moves to the plain one), and
 * the other languages' words (/de/ueber-uns/) are rewritten to the routes (/de/about moves to /de/ueber-uns). Rewrites,
 * not a proxy: nothing runs per request and the pages stay built ahead.
 */
const LANGUAGE_RULES = languageNextConfig(SITE_ROUTES);

const nextConfig: NextConfig = {
  // Bots get the page built ahead like everyone else (PageSpeed, Bing, link previews): see @ttn/config/htmlLimitedBots.
  htmlLimitedBots: NO_HTML_LIMITED_BOTS,
  // Every address ends with "/" (decided 2026-12-10), as on the WordPress website this one replaces: "/about" moves to
  // "/about/" (308), files ("/sitemap.xml", "/icons.svg") keep theirs. lib/routes.ts writes every address this way.
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // next/image widths are the widths library photos are stored in, so each srcset entry names a real file.
  images: { deviceSizes: VARIANT_WIDTHS, imageSizes: [], qualities: [60, 75] },
  // "/(.*)", not "/:path*": that pattern misses every address ending with "/".
  headers: async () => [{ source: "/(.*)", headers: SECURITY_HEADERS }],
  redirects: async () => [...WORDPRESS_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })), ...LANGUAGE_RULES.redirects],
  rewrites: async () => ({ beforeFiles: [], afterFiles: LANGUAGE_RULES.rewrites, fallback: [] }),
  experimental: {
    // Every build compiles from scratch: with the compiler cache Vercel restores from the last deploy, Mardi and Annapurna
    // went live with a stylesheet missing the new Treks page's classes (2026-12-27). Compiling takes seconds.
    turbopackFileSystemCacheForBuild: false,
    // The root layout is under `[lang]`, so an address that matches no route needs its own 404 page (app/global-not-found.tsx).
    globalNotFound: true,
    // The stylesheet is one cached file: inlined, its 60 KB sat in the HTML and twice more in React's payload (180 KB of
    // every page, 3 s of parsing on a phone), and the first paint on a cached visit was no faster.
    inlineCss: false,
    // The database's small compute plan: see apps/web/next.config.ts.
    staticGenerationMaxConcurrency: 2,
    staticGenerationMinPagesPerWorker: 1000,
    // One build worker: without it Next starts one per CPU, each reading every page's data again on its own, and
    // several websites building at once timed the database out (2026-11-28). The pages above only queue up.
    cpus: 1,
    staticGenerationRetryCount: 3,
  },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
