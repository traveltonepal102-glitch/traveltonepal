import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";

/** "Maya Gurung" → "MG": the first letters of the first two words. */
const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const SIZES = {
  32: { box: "size-8 text-xs", sizes: "32px" },
  40: { box: "size-10 text-sm", sizes: "40px" },
  48: { box: "size-12 text-base", sizes: "48px" },
  64: { box: "size-16 text-[22px]", sizes: "64px" },
} as const;

type PersonAvatarProps = {
  name: string;
  photo?: SiteImageSource;
  size?: keyof typeof SIZES;
  /** The circle behind the initials: charcoal for an author, red for the guide who checked. */
  tone?: "charcoal" | "rhodo";
};

/**
 * A person beside their name (an author, a checker): their photo, else their initials in a circle (design: `avatar`).
 * The photo keeps its alt text from the library; the initials are hidden from screen readers, as the name follows.
 */
export const PersonAvatar = ({ name, photo, size = 48, tone = "charcoal" }: PersonAvatarProps) => {
  const { box, sizes } = SIZES[size];
  if (photo) {
    return (
      <span className={`relative block flex-none overflow-hidden rounded-full bg-rhodo-tint ${box}`}>
        <SiteImage image={photo} sizes={sizes} className="object-cover" />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`inline-flex flex-none items-center justify-center rounded-full font-bold text-white ${tone === "rhodo" ? "bg-rhodo" : "bg-charcoal"} ${box}`}>
      {initialsOf(name)}
    </span>
  );
};
