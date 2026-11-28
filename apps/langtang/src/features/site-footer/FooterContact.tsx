import { SocialIcon } from "@/components/ui/SocialIcon";
import type { SiteSettings } from "@/features/site-settings/types";

type FooterContactProps = Pick<SiteSettings, "officeAddress" | "officeHours" | "social">;

/** "Visit us" (design: the footer's last column): the office, its hours and the social profiles, each left out while blank in Site settings. */
export const FooterContact = ({ officeAddress, officeHours, social }: FooterContactProps) => (
  <div className="flex flex-col gap-2.5">
    {(officeAddress || officeHours) && (
      <p className="leading-[1.9]">
        {officeAddress}
        {officeHours && <span className="block">{officeHours}</span>}
      </p>
    )}
    {social.length > 0 && (
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {social.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="inline-flex size-11 items-center justify-center rounded-full border border-solid border-night-line text-snow hover:border-panda hover:text-panda"
            >
              <SocialIcon label={link.label} />
            </a>
          </li>
        ))}
      </ul>
    )}
  </div>
);
