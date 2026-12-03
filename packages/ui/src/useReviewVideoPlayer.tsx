"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * How the big player of a "video reviews" section plays (every website, 2026-12-03):
 * - "cover": only the cover photo and a play button; nothing is requested from YouTube.
 * - "auto": started by itself, muted, because half of it scrolled into view or it got keyboard focus. Only once the
 *   visitor allowed "External media" and doesn't prefer reduced motion. It pauses while scrolled away and goes on
 *   when it comes back.
 * - "chosen": the visitor pressed play or picked a video, so it plays with sound (their click allows it).
 */
type PlayerMode = "cover" | "auto" | "chosen";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";

const subscribeToMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

/** Sends a command to the YouTube player (its JS API, on through enablejsapi=1). */
const command = (frame: HTMLIFrameElement | null, func: "playVideo" | "pauseVideo" | "unMute") =>
  frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), YOUTUBE_ORIGIN);

type ReviewVideoPlayerOptions = {
  /** How many videos the section has (the big player shows one at a time). */
  count: number;
  /** The visitor allowed "External media" (the website's own consent hook). */
  isExternalMediaAllowed: boolean;
};

/**
 * The big player's state for a video reviews section: which video it shows, whether the YouTube frame is loaded and
 * muted, and the refs that watch it. Put `containerRef` on the player's box and `frameRef` on the iframe.
 */
export const useReviewVideoPlayer = ({ count, isExternalMediaAllowed }: ReviewVideoPlayerOptions) => {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<PlayerMode>("cover");
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [box, setBox] = useState<HTMLElement | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const isReducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => true);
  const canStartByItself = isExternalMediaAllowed && !isReducedMotion && count > 0;

  // Starts muted once half of it is in view; pauses while it is scrolled away, goes on when it is back.
  useEffect(() => {
    if (!box || !canStartByItself) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          setMode((current) => (current === "cover" ? "auto" : current));
          command(frameRef.current, "playVideo");
        } else {
          command(frameRef.current, "pauseVideo");
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [box, canStartByItself]);

  // Keyboard focus on the player (its button or the frame) starts it too.
  useEffect(() => {
    if (!box || !canStartByItself) return;
    const onFocus = () => setMode((current) => (current === "cover" ? "auto" : current));
    box.addEventListener("focusin", onFocus);
    return () => box.removeEventListener("focusin", onFocus);
  }, [box, canStartByItself]);

  /** The visitor pressed play on the cover: the video loads and plays with sound. */
  const play = useCallback(() => {
    setMode("chosen");
    setIsSoundOn(true);
  }, []);

  /** The visitor picked a video from the list: it plays in the big player, with sound. */
  const select = useCallback(
    (next: number) => {
      if (next < 0 || next >= count) return;
      setIndex(next);
      setMode("chosen");
      setIsSoundOn(true);
      box?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
    },
    [box, count],
  );

  const turnSoundOn = useCallback(() => {
    command(frameRef.current, "unMute");
    command(frameRef.current, "playVideo");
    setIsSoundOn(true);
  }, []);

  return {
    index: Math.min(index, Math.max(count - 1, 0)),
    /** The YouTube frame is on the page (nothing loads from YouTube before). */
    isLoaded: mode !== "cover",
    /** Playing by itself without sound: show "Turn sound on". */
    isMuted: mode === "auto" && !isSoundOn,
    /** The frame's muted state when it loads (changing it later goes through turnSoundOn, not a new address). */
    startsMuted: mode === "auto",
    containerRef: setBox,
    frameRef,
    play,
    select,
    turnSoundOn,
  };
};

export type ReviewVideoPlayer = ReturnType<typeof useReviewVideoPlayer>;
