/**
 * Every website's `htmlLimitedBots` (next.config.ts): no visitor is treated as an "HTML-limited bot" (decided 2026-12-24).
 *
 * Next.js keeps a list of bots (Chrome-Lighthouse = PageSpeed, Bingbot, WhatsApp and Facebook link previews, Applebot,
 * some Google tools…) that, with Cache Components, skip the page built ahead and get a fresh render on every request, so
 * their metadata waits in the `<head>`. Our pages are built ahead with their title, description, canonical and share tags
 * already in the `<head>`, so the fresh render bought nothing and cost a full set of database reads per bot visit: on the
 * small Supabase plan PageSpeed got no answer ("Unable to resolve"), Bing waited 27 s and WhatsApp previews 10 s, while
 * people got the cached page in 0.3 s. A pattern no user agent contains gives them the same cached page as everyone else.
 * It is a plain word, not a never-matching lookahead such as `(?!)`: the build copies it into Vercel's routing rules
 * (a `user-agent` header match), whose regex engine may not take lookarounds.
 */
export const NO_HTML_LIMITED_BOTS = /ttn-no-html-limited-bots/;
