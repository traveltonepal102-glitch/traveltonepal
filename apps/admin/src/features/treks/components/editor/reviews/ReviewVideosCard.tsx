"use client";

import { Icon } from "@ttn/ui/icon";
import { useState } from "react";

import { secondaryButton } from "@/components/ui/buttonStyles";
import { FieldError } from "@/components/ui/FieldError";
import { FormSection } from "@/components/ui/FormSection";
import { Link } from "@/components/ui/Link";
import { LibraryVideoDialog } from "@/features/videos/components/LibraryVideoDialog";
import { VIDEOS_PATH } from "@/features/videos/constants";
import type { LibraryVideo } from "@/features/videos/types";
import { useRowList } from "@/hooks/useRowList";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { MAX_REVIEW_VIDEOS } from "../../../constants";
import type { TrekReviewVideo } from "../../../types";
import { ReviewVideoRow } from "./ReviewVideoRow";

type ReviewVideosCardProps = {
  videos: TrekReviewVideo[];
  errors: FieldErrors;
  onEdit: () => void;
};

/**
 * "Video reviews": YouTube videos in which trekkers talk about this trek, in page order (the first plays big, the
 * others follow as a carousel), each with a cover photo and the trekker's own words. Saved with the trek.
 */
export const ReviewVideosCard = ({ videos, errors, onEdit }: ReviewVideosCardProps) => {
  const list = useRowList<TrekReviewVideo>(videos, onEdit);
  const [isChoosing, setIsChoosing] = useState(false);
  const isFull = list.rows.length >= MAX_REVIEW_VIDEOS;

  const addVideo = (video: LibraryVideo) =>
    list.add({ id: null, youtubeId: video.youtubeId, title: video.title, cover: null, name: "", country: "", quote: "" });

  return (
    <FormSection
      title="Video reviews"
      hint="Shown above the Google reviews on this trek's page. With the visitor's OK for YouTube, the first one plays without sound when it comes into view; otherwise its cover shows with a play button."
      aside={<span className="rounded-full bg-page px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-muted-foreground">{list.rows.length} videos</span>}
    >
      {list.rows.length > 0 && (
        <ol className="m-0 flex list-none flex-col gap-3 p-0">
          {list.rows.map((row, index) => (
            <ReviewVideoRow
              key={row.key}
              video={row}
              index={index}
              count={list.rows.length}
              errors={errors}
              onMove={(to) => list.move(index, to)}
              onRemove={() => list.remove(row.key)}
              onEdit={onEdit}
            />
          ))}
        </ol>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setIsChoosing(true)} disabled={isFull} className={secondaryButton}>
          <Icon name="add" size={18} />
          Add a video review
        </button>
        <span className="text-caption text-muted-foreground">
          {isFull ? `Up to ${MAX_REVIEW_VIDEOS} videos. ` : ""}Pick a video from the library or paste a new YouTube link. Titles are changed in{" "}
          <Link href={VIDEOS_PATH} className="font-semibold text-brand">
            Photos and videos
          </Link>
          .
        </span>
      </div>
      <FieldError id="review-videos-error" message={errors.reviewVideos} />
      {isChoosing && (
        <LibraryVideoDialog title="Add a video review" selectedIds={list.rows.map((row) => row.youtubeId)} onChoose={addVideo} onClose={() => setIsChoosing(false)} />
      )}
    </FormSection>
  );
};
