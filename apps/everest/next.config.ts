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
 * Several languages on one website (2026-11-30), from the shared language base: every page is under `app/[lang]`; the
 * main language (German) keeps its plain addresses ("/ueber-uns" is served by `/de/ueber-uns`, and `/de/…` moves to the
 * plain one), and the other languages' words (/en/about) are rewritten to the routes, named in German (/en/ueber-uns
 * moves to /en/about). Rewrites, not a proxy: nothing runs per request and the pages stay built ahead.
 */
const LANGUAGE_RULES = languageNextConfig(SITE_ROUTES);

const nextConfig: NextConfig = {
  // Bots get the page built ahead like everyone else (PageSpeed, Bing, link previews): see @ttn/config/htmlLimitedBots.
  htmlLimitedBots: NO_HTML_LIMITED_BOTS,
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // next/image widths are the widths library photos are stored in, so each srcset entry names a real file.
  images: { deviceSizes: VARIANT_WIDTHS, imageSizes: [], qualities: [60, 75] },
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
  redirects: async () => LANGUAGE_RULES.redirects,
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
