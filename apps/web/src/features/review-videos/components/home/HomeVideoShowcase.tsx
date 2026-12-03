"use client";

import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";

import { useYouTubeConsent } from "../../hooks/useYouTubeConsent";
import { ReviewVideoCards } from "../ReviewVideoCards";
import { ReviewVideoStage } from "../ReviewVideoStage";
import { HomeVideoDetails } from "./HomeVideoDetails";

/**
 * The home section on tablets and desktops (design: TTN-Home): the big player on the left, "1 of n", the trekker's
 * words and their trek on the right; with more videos, "More trekkers" as a row of cards that play in the big player.
 */
export const HomeVideoShowcase = ({ videos }: { videos: readonly ReviewVideo[] }) => {
  const consent = useYouTubeConsent();
  const player = useReviewVideoPlayer({ count: videos.length, isExternalMediaAllowed: consent.isAllowed });
  const video = videos[player.index];
  if (!video) return null;

  return (
    <div className="flex flex-col gap-9">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-10">
        <ReviewVideoStage
          video={video}
          containerRef={player.containerRef}
          frameRef={player.frameRef}
          isLoaded={player.isLoaded}
          isMuted={player.isMuted}
          startsMuted={player.startsMuted}
          onPlay={player.play}
          onSoundOn={player.turnSoundOn}
          isConsentNeeded={consent.isNeeded}
          onAllow={consent.allow}
          sizes="(min-width: 1240px) 740px, (min-width: 1024px) 60vw, 100vw"
          tone="dark"
          frameClassName="rounded-xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]"
        />
        <HomeVideoDetails video={video} position={player.index + 1} count={videos.length} />
      </div>
      {videos.length > 1 && <ReviewVideoCards videos={videos} current={player.index} onPick={player.select} variant="home" />}
    </div>
  );
};
