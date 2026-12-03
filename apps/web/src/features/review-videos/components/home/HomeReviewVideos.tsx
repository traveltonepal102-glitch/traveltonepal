"use client";

import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { useIsWideScreen } from "../../hooks/useIsWideScreen";
import { HomeVideoShowcase } from "./HomeVideoShowcase";
import { HomeVideoSwipe } from "./HomeVideoSwipe";

/**
 * The home section's videos, laid out for the screen: the big player beside the trekker's words with a row of cards
 * (tablets and desktops), or a swipe row of full cards where the card in view plays (phones). Before the browser is
 * read both are sent, one hidden by CSS, so neither layout jumps; then only the one that fits stays, so the section
 * never has two YouTube players.
 */
export const HomeReviewVideos = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const isWide = useIsWideScreen();
  if (isWide === true) return <HomeVideoShowcase videos={videos} />;
  if (isWide === false) return <HomeVideoSwipe videos={videos} />;

  return (
    <>
      <div className="max-md:hidden">
        <HomeVideoShowcase videos={videos} />
      </div>
      <div className="md:hidden">
        <HomeVideoSwipe videos={videos} />
      </div>
    </>
  );
};
