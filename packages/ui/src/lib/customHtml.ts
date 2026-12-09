/*
 * A travel guide's "Custom HTML" section: the admin's own markup, shown on the website exactly as pasted (decided
 * 2026-12-09: styles, SVG, buttons, frames such as a Google map, and scripts such as a chart's). Only admins write it.
 * Its scripts are made inert in the page's HTML and run once by `CustomHtml` (@ttn/ui/CustomHtml) when the section is
 * on screen: scripts React puts into a page never run, and this way they run once whether the visitor opened the page
 * directly or by a link. Data scripts (JSON-LD and other non-JavaScript types) stay as they are, so Google reads them.
 */

/** The type an inert script carries in the page until `CustomHtml` runs it. */
export const INERT_SCRIPT_TYPE = "text/x-custom-html";

/** The script's own type (only "module" is kept), for when it runs. */
export const SCRIPT_TYPE_ATTRIBUTE = "data-custom-html-type";

const JAVASCRIPT_TYPES = new Set(["", "module", "text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript"]);
const SCRIPT_OPEN = /<script\b([^>]*)>/gi;
const SCRIPT_CLOSE = /<\/script\s*>/gi;
const TYPE_ATTRIBUTE = /\stype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i;

const typeOf = (attributes: string) => {
  const match = TYPE_ATTRIBUTE.exec(attributes);
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim().toLowerCase();
};

/** A JavaScript script's opening tag, made inert; any other script's as it was. */
const inertOpening = (tag: string, attributes: string) => {
  const type = typeOf(attributes);
  if (!JAVASCRIPT_TYPES.has(type)) return tag;
  const kept = attributes.replace(TYPE_ATTRIBUTE, "");
  const original = type === "module" ? ` ${SCRIPT_TYPE_ATTRIBUTE}="module"` : "";
  return `<script type="${INERT_SCRIPT_TYPE}"${original}${kept}>`;
};

/** The HTML as the website sends it: the same markup, its JavaScript inert until `CustomHtml` runs it. */
export const prepareCustomHtml = (html: string) => {
  let result = "";
  let from = 0;
  SCRIPT_OPEN.lastIndex = 0;
  for (let open = SCRIPT_OPEN.exec(html); open; open = SCRIPT_OPEN.exec(html)) {
    result += html.slice(from, open.index) + inertOpening(open[0], open[1] ?? "");
    // A script's own text may hold "<script>" in a string: look for the next one only after it ends.
    SCRIPT_CLOSE.lastIndex = SCRIPT_OPEN.lastIndex;
    const close = SCRIPT_CLOSE.exec(html);
    from = close ? close.index + close[0].length : html.length;
    result += html.slice(SCRIPT_OPEN.lastIndex, from);
    SCRIPT_OPEN.lastIndex = from;
  }
  return result + html.slice(from);
};

/** Whether the HTML has anything in it but comments and spaces (a map frame alone counts). */
export const hasCustomHtml = (html: string) => html.replace(/<!--[\s\S]*?(-->|$)/g, "").trim() !== "";
