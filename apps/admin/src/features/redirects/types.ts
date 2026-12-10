/** One of a website's redirects (admin › Redirects, `site_redirects`): an old address and where it leads now. */
export type Redirect = {
  /** A path, as the websites look it up: "/home-page" (lower case, no trailing slash). */
  fromPath: string;
  /** A path on the same website ("/treks") or an https:// address. */
  toPath: string;
  /** 308 (Google moves the old page's ranking to the new address) or 307 (for a while). */
  isPermanent: boolean;
};

/** A page the website shows at `path` (kept like an old address): a redirect from there waits while the page is there. */
export type LivePage = { path: string; name: string };
