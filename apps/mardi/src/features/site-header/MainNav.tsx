"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { languageOfPath } from "@/lib/languages";
import { addressOfPath, routesOf } from "@/lib/routes";

import { isCurrentPage } from "./isCurrentPage";
import { NavDropdown } from "./NavDropdown";
import { NAV_LINK, navLinkColour } from "./navStyles";
import type { NavMenu } from "./types";

type MainNavProps = {
  /** The menu's name for screen readers, in the page's language. */
  label: string;
  treks: NavMenu;
  /** Every other trek's address, the ones the menu leaves out too. */
  trekHrefs: readonly string[];
  links: readonly { href: string; label: string }[];
};

/** The menu itself; `pathname` is null where the address isn't known yet, and then nothing is marked. */
const MainNavView = ({ label, treks, trekHrefs, links, pathname }: MainNavProps & { pathname: string | null }) => {
  // "Treks" is marked on another trek's page and on the Treks page; the home page (the main trek) marks nothing, as in the design.
  const isHome = pathname !== null && pathname === routesOf(languageOfPath(pathname)).home;
  const currentTrek = pathname !== null && !isHome ? [...trekHrefs, treks.more?.href].find((href) => href === pathname) : undefined;
  return (
    <nav aria-label={label} className="flex items-center gap-7 max-[1000px]:hidden">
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
  // The address shown, whether the page is being built ("/en/about") or open in the browser ("/about"), so both mark the same link.
  const pathname = addressOfPath(usePathname());
  return <MainNavView {...props} pathname={pathname} />;
};

/** The same menu with nothing marked: what a page whose address is known only on request (a mistyped one) shows first. */
export const MainNavStatic = (props: MainNavProps) => <MainNavView {...props} pathname={null} />;
