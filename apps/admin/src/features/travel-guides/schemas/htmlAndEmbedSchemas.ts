import { toEmbed } from "@ttn/config/embeds";
import type { EmbedHeight } from "@ttn/config/embeds";
import { z } from "zod";

import { requiredText, text } from "@/lib/forms/formFields";

import { SECTION_LIMITS as LIMIT } from "../sectionKinds";
import { sectionId } from "./sectionFields";

export const htmlSection = z.object({
  id: sectionId,
  type: z.literal("html"),
  // No length limit (decided 2026-11-13), and saved as pasted (decided 2026-12-09): styles, SVG, frames and scripts
  // show on the website as they are (@ttn/ui/lib/customHtml).
  html: z.string().trim().min(1, "Write the HTML, or remove this section."),
});

const HEIGHTS = ["short", "medium", "tall"] as const satisfies readonly EmbedHeight[];

/** "Embed": the pasted code or link is saved as the frame's address: any https address (decided 2026-11-13), loaded on the website only after a click or consent. */
export const embedSection = z.object({
  id: sectionId,
  type: z.literal("embed"),
  code: z
    .string()
    .max(LIMIT.embedCode, "That's too long for an embed code: paste only the <iframe …> part.")
    .transform((value, context) => {
      const embed = toEmbed(value);
      if (embed) return embed.url;
      context.addIssue({ code: "custom", message: value.trim() ? "Paste an embed code or an https link (no http, passwords or ports)." : "Paste the embed code or link." });
      return z.NEVER;
    }),
  height: z.enum(HEIGHTS, "Pick how tall it shows."),
  title: requiredText(LIMIT.embedTitle, "Write a title: it names the map or video for screen readers."),
  caption: text(LIMIT.caption),
});
