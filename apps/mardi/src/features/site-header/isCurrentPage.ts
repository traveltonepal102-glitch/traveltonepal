/** Whether a menu link names the page being shown, or the section it is in ("/blogs" on "/blogs/page/2"); home only on "/". */
export const isCurrentPage = (pathname: string | null, href: string) => {
  if (pathname === null) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};
