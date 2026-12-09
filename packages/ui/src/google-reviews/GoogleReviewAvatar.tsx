import type { ReactNode } from "react";

/** Google gives reviewers without a photo a coloured circle; these are its kind of colours (white on each ≥ 4.5:1). */
const INITIAL_COLOURS = ["bg-google-avatar-1", "bg-google-avatar-2", "bg-google-avatar-3", "bg-google-avatar-4", "bg-google-avatar-5"] as const;

/** The first letter of a name, even when it is an accent or emoji (one character, not one code unit). */
const initialOf = (name: string) => Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "";

/** The same name always gets the same colour. */
const colourOf = (name: string) => INITIAL_COLOURS[Array.from(name).reduce((sum, letter) => sum + (letter.codePointAt(0) ?? 0), 0) % INITIAL_COLOURS.length];

type GoogleReviewAvatarProps = {
  name: string;
  /** The reviewer's photo, drawn by the website's own image component to fill the circle (`object-cover`, 40px); none: their initial. */
  image?: ReactNode;
};

/** The reviewer's round photo, else their initial in a coloured circle, as on Google. Decorative: the name is beside it. */
export const GoogleReviewAvatar = ({ name, image }: GoogleReviewAvatarProps) => (
  <span
    aria-hidden="true"
    className={`relative inline-flex size-10 flex-none items-center justify-center overflow-hidden rounded-full text-lg font-semibold text-google-surface ${image ? "bg-google-line" : colourOf(name)}`}
  >
    {image ?? initialOf(name)}
  </span>
);
