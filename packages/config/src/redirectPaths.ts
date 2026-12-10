/**
 * Redirects typed in the admin (2026-12-10, `site_redirects`): how an old address is kept and looked up. The admin
 * saves each old address with `redirectPathKey` and the websites look the visited address up with it, so
 * "/Home-Page/", "/home-page?x=1" and "/home%2Dpage" all find "/home-page".
 */

/** The database's limits (site_redirects' checks), and the most one website keeps (the database API returns up to 1000 rows). */
export const REDIRECT_LIMITS = { fromPath: 500, toPath: 1000, perSite: 1000 } as const;

const decodePath = (path: string) => {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
};

/** An address as the redirect list keeps it: the path only, decoded, lower case, starting with "/" and without a trailing slash ("/" stays "/"). */
export const redirectPathKey = (path: string): string => {
  const pathOnly = decodePath(path.trim().split(/[?#]/)[0] ?? "");
  const withSlash = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  return (withSlash.replace(/\/+$/, "") || "/").toLowerCase();
};

/** Whether a kept old address is one the database takes: a path of its own (never "/"), nothing blank or "\" in it. */
export const isRedirectFromPath = (path: string) =>
  path.length >= 2 && path.length <= REDIRECT_LIMITS.fromPath && path.startsWith("/") && !path.endsWith("/") && !/[\s?#\\]/.test(path);

/** Whether a target is one the database takes: a path on the same website ("/treks", not "//…") or an https:// address. */
export const isRedirectTarget = (target: string) => {
  if (target.length === 0 || target.length > REDIRECT_LIMITS.toPath || /[\s\\]/.test(target)) return false;
  if (target.startsWith("/")) return !target.startsWith("//");
  return /^https:\/\/[^/?#]+([/?#]|$)/.test(target);
};
