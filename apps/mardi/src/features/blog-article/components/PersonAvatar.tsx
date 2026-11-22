import type { SiteImageSource } from "@ttn/site-data/images";

import { SiteImage } from "@/components/ui/SiteImage";

const SIZES = {
  /** On the "Start here" card. */
  tiny: { box: "size-8.5 text-sm", sizes: "34px" },
  small: { box: "size-11 text-base", sizes: "44px" },
  large: { box: "size-16 text-2xl", sizes: "64px" },
} as const;

const TONES = { sun: "bg-sun-tint text-sun-ink", forest: "bg-forest text-snow" } as const;

type PersonAvatarProps = { name: string; photo?: SiteImageSource; size?: keyof typeof SIZES; tone?: keyof typeof TONES };

/** A person's round photo, or the first letter of their name on a warm or green disc. Decorative: their name is beside it. */
export const PersonAvatar = ({ name, photo, size = "small", tone = "sun" }: PersonAvatarProps) => (
  <span aria-hidden="true" className={`relative flex flex-none items-center justify-center overflow-hidden rounded-full leading-none font-bold ${SIZES[size].box} ${TONES[tone]}`}>
    {photo ? <SiteImage image={{ ...photo, alt: "" }} sizes={SIZES[size].sizes} className="object-cover" /> : name.trim().charAt(0).toUpperCase()}
  </span>
);
