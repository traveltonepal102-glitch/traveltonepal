import type { ReactNode } from "react";

type HeaderContactLinkProps = {
  href: string;
  /** The small label over the value ("WhatsApp", "Email"). */
  label: string;
  value: string;
  /** The mark in the round disc. */
  icon: ReactNode;
  /** The disc's colours. */
  discClassName: string;
  /** Up to which width only the disc shows (the words stay for screen readers). */
  wordsHiddenClassName: string;
  /** WhatsApp opens in a new tab; email stays in this one. */
  isNewTab?: boolean;
};

/** A way to reach us at the header's right (design: header right): a round disc, a small label and the value. */
export const HeaderContactLink = ({ href, label, value, icon, discClassName, wordsHiddenClassName, isNewTab = false }: HeaderContactLinkProps) => (
  <a
    href={href}
    rel={isNewTab ? "nofollow noopener" : "nofollow"}
    target={isNewTab ? "_blank" : undefined}
    className="flex min-h-11 items-center gap-2.5 text-night no-underline hover:text-forest"
  >
    <span aria-hidden="true" className={`flex size-10 flex-none items-center justify-center rounded-full ${discClassName}`}>
      {icon}
    </span>
    <span className={`flex flex-col leading-[1.2] ${wordsHiddenClassName}`}>
      <span className="eyebrow text-[11px] text-muted">{label}</span>
      <span className="text-[17px] font-bold whitespace-nowrap">{value}</span>
    </span>
  </a>
);
