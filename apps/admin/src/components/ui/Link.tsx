import NextLink from "next/link";
import type { ComponentProps } from "react";

type LinkProps = Omit<ComponentProps<typeof NextLink>, "prefetch">;

/**
 * Every link inside the admin: next/link without loading ahead. Next.js otherwise asks the server for each link on
 * screen (26 requests to open the Dashboard), and as admin screens are made per request, the answer holds none of
 * the screen, so the click was no quicker. A screen loads when it is clicked. eslint.config.mjs refuses next/link elsewhere.
 */
export const Link = (props: LinkProps) => <NextLink {...props} prefetch={false} />;
