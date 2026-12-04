import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SiteLink } from "@/features/site-settings/types";

/** The social profiles from Site settings, as round icon links under the footer's line; nothing while none is typed. */
export const FooterSocial = ({ social, label }: { social: readonly SiteLink[]; label: string }) =>
  social.length > 0 ? (
    <ul aria-label={label} className="m-0 flex list-none flex-wrap gap-2.5 p-0">
      {social.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="inline-flex size-11 items-center justify-center rounded-full border border-solid border-night-line text-on-night hover:border-on-night hover:text-snow"
          >
            <SocialIcon label={link.label} />
          </a>
        </li>
      ))}
    </ul>
  ) : null;
