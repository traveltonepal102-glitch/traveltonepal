"use client";

import { Icon } from "@ttn/ui/icon";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";
import { useReviewVideoPlayer } from "@ttn/ui/useReviewVideoPlayer";
import Link from "next/link";
import type { MouseEvent } from "react";

import { SiteImage } from "@/components/ui/SiteImage";
import { trekPath } from "@/lib/routes";

import { useYouTubeConsent } from "../../hooks/useYouTubeConsent";
import { PlayGlyph } from "../PlayGlyph";
import { ReviewVideoStage } from "../ReviewVideoStage";

const SIZES = "(min-width: 500px) 420px, 85vw";

/** The card in view: its own player, so it starts as the big player does and stops when swiped away (unmounted). */
const CardPlayer = ({ video }: { video: ReviewVideo }) => {
  const consent = useYouTubeConsent();
  const player = useReviewVideoPlayer({ count: 1, isExternalMediaAllowed: consent.isAllowed });
  return (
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
      sizes={SIZES}
      tone="dark"
      noteClassName="max-sm:px-4.5"
    />
  );
};

/** A card's play button out of view brings the card into view, where it becomes the one with the player. */
const showCard = (event: MouseEvent<HTMLButtonElement>) => {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  event.currentTarget.closest("li")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "nearest", inline: "start" });
};

type SwipeVideoCardProps = { video: ReviewVideo; isInView: boolean };

/** One card of the phone's swipe row (design: TTN-Phone): the video or its cover, the quote, the trekker, their trek. */
export const SwipeVideoCard = ({ video, isInView }: SwipeVideoCardProps) => (
  <article aria-label={video.name} className="flex w-full flex-col overflow-hidden rounded-xl bg-white/7">
    {isInView ? (
      <CardPlayer video={video} />
    ) : (
      <button type="button" onClick={showCard} aria-label={`Show ${video.name}'s video`} className="relative block aspect-video cursor-pointer bg-navy">
        <SiteImage image={{ ...video.cover, alt: "" }} sizes={SIZES} className="object-cover" />
        <span className="absolute inset-0 flex items-center justify-center bg-navy/30">
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-white/95 text-brand">
            <PlayGlyph size={22} />
          </span>
        </span>
      </button>
    )}
    <div className="flex flex-1 flex-col gap-3.5 px-4.5 pt-4.5 pb-4">
      {video.quote && <blockquote className="font-display text-[20px] leading-6.5 font-bold text-white">“{video.quote}”</blockquote>}
      <p className="text-body-sm text-navy-text">
        <strong className="text-white">{video.name}</strong>
        {video.country && ` · ${video.country}`}
      </p>
      {video.trekHasPage && (
        <Link
          href={trekPath(video.trekSlug)}
          className="mt-auto flex min-h-12 items-center justify-between gap-2.5 rounded-full bg-white/10 py-1.5 pr-1.5 pl-4 text-body font-bold text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {video.trekName}
          <span className="inline-flex size-9 flex-none items-center justify-center rounded-full bg-brand">
            <Icon name="arrow_forward" size={18} />
          </span>
        </Link>
      )}
    </div>
  </article>
);
