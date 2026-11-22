"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ROUTES } from "@/lib/routes";

import { isCurrentPage } from "./isCurrentPage";
import { NavDropdown } from "./NavDropdown";
import { NAV_LINK, navLinkColour } from "./navStyles";
import type { NavMenu } from "./types";

type MainNavProps = {
  treks: NavMenu;
  links: readonly { href: string; label: string }[];
};

/** The menu itself; `pathname` is null where the address isn't known yet, and then nothing is marked. */
const MainNavView = ({ treks, links, pathname }: MainNavProps & { pathname: string | null }) => {
  // "Treks" is marked on another trek's page; the home page (the main trek) marks nothing, as in the design.
  const currentTrek = pathname !== ROUTES.home ? treks.items.find((item) => item.href === pathname)?.href : undefined;
  return (
    <nav aria-label="Main" className="flex items-center gap-7 max-[1000px]:hidden">
      <NavDropdown {...treks} isCurrent={currentTrek !== undefined} currentHref={currentTrek} />
      {links.map((link) => {
        const isCurrent = isCurrentPage(pathname, link.href);
        return (
          <Link key={link.href} href={link.href} aria-current={isCurrent ? "page" : undefined} className={`${NAV_LINK} ${navLinkColour(isCurrent)}`}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};

/** The header's menu on a wide screen (design: Treks, Blog, About us, Contact), marking the page shown (aria-current, in forest). */
export const MainNav = (props: MainNavProps) => {
  const pathname = usePathname();
  return <MainNavView {...props} pathname={pathname} />;
};

/** The same menu with nothing marked: what a page whose address is known only on request (a mistyped one) shows first. */
export const MainNavStatic = (props: MainNavProps) => <MainNavView {...props} pathname={null} />;
