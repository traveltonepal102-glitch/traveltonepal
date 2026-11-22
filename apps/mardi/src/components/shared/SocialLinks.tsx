import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SiteLink } from "@/features/site-settings/types";
import { SITE_NAME } from "@/lib/site";

type SocialLinksProps = {
  /** The social profiles typed in Site settings (only the filled ones). */
  links: readonly SiteLink[];
  /** Classes for the list. */
  className?: string;
  /** Classes for each link: its size, colours and hover. */
  linkClassName: string;
  iconSize?: number;
};

/** The website's social profiles as their brands' marks, each opening in a new tab; nothing while none is typed. */
export const SocialLinks = ({ links, className = "", linkClassName, iconSize = 18 }: SocialLinksProps) => {
  if (links.length === 0) return null;

  return (
    <ul aria-label={`${SITE_NAME} on social media`} className={`m-0 flex list-none flex-wrap items-center p-0 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${SITE_NAME} on ${link.label}`} className={linkClassName}>
            <SocialIcon label={link.label} size={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  );
};
