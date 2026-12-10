export const REDIRECTS_PATH = "/redirects";

/** The form's repeated fields, one of each per redirect in order. */
export const REDIRECT_FIELDS = { from: "redirectFrom", to: "redirectTo", kind: "redirectKind" } as const;

/** The "Kind" choice: a permanent move (Google moves the ranking) or a redirect for a while. */
export const REDIRECT_KINDS = [
  { value: "permanent", label: "Permanent (301)" },
  { value: "temporary", label: "For a while (302)" },
] as const;
