import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";

/** Google gives reviewers without a photo a coloured circle; here the colours are the website's own (white on each ≥ 4.9:1). */
const INITIAL_COLOURS = ["bg-rust", "bg-glacier-deep", "bg-leaf-ink", "bg-mahogany", "bg-night-raised"] as const;

/** The first letter of a name, even when it is an accent or emoji (one character, not one code unit). */
const initialOf = (name: string) => Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "";

/** The same name always gets the same colour. */
const colourOf = (name: string) => INITIAL_COLOURS[Array.from(name).reduce((sum, letter) => sum + (letter.codePointAt(0) ?? 0), 0) % INITIAL_COLOURS.length];

/** The reviewer's round photo, else their initial in a coloured circle (as on Google). Decorative: the name is beside it. */
export const ReviewerAvatar = ({ name, photo }: { name: string; photo?: SiteImageSource }) => (
  <span
    aria-hidden="true"
    className={`relative inline-flex size-10 flex-none items-center justify-center overflow-hidden rounded-full text-lg font-semibold text-snow ${photo ? "bg-sand" : colourOf(name)}`}
  >
    {photo ? <SiteImage image={photo} sizes="40px" className="object-cover" /> : initialOf(name)}
  </span>
);
