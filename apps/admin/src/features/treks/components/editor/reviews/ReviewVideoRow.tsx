"use client";

import { Icon } from "@ttn/ui/icon";

import { ghostIconButton } from "@/components/ui/buttonStyles";
import { FieldError } from "@/components/ui/FieldError";
import { TextField } from "@/components/ui/TextField";
import { LibraryPhotoField } from "@/features/photos/components/LibraryPhotoField";
import { VideoThumbnail } from "@/features/videos/components/VideoThumbnail";
import { youtubeWatchUrl } from "@/features/videos/lib/youtube";
import type { FieldErrors } from "@/lib/forms/fieldErrors";

import { REVIEW_VIDEO_LIMITS as LIMIT } from "../../../constants";
import type { TrekReviewVideo } from "../../../types";

type ReviewVideoRowProps = {
  video: TrekReviewVideo;
  index: number;
  count: number;
  errors: FieldErrors;
  onMove: (to: number) => void;
  onRemove: () => void;
  onEdit: () => void;
};

/**
 * One video review in the editor: the video (watch it on YouTube), its cover photo and the trekker's words. Sent as
 * reviewVideoId / reviewVideoYoutubeId / reviewVideoCoverId / reviewVideoName / reviewVideoCountry / reviewVideoQuote.
 */
export const ReviewVideoRow = ({ video, index, count, errors, onMove, onRemove, onEdit }: ReviewVideoRowProps) => {
  const field = (name: string) => errors[`reviewVideos.${index}.${name}`];
  const number = index + 1;

  return (
    <li className="flex flex-col gap-3 rounded-xl border border-solid border-border bg-page p-3">
      <input type="hidden" name="reviewVideoId" value={video.id ?? ""} />
      <input type="hidden" name="reviewVideoYoutubeId" value={video.youtubeId} />
      <div className="flex items-start gap-3">
        <a href={youtubeWatchUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" className="block w-36 flex-none overflow-hidden rounded-md">
          <VideoThumbnail youtubeId={video.youtubeId} hasPlayIcon />
          <span className="sr-only">Watch on YouTube (opens a new tab)</span>
        </a>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="m-0 text-caption font-bold text-muted-foreground">{index === 0 ? "1 · Plays big at the top" : `${number}`}</p>
          <p className="m-0 text-body-sm font-bold text-ink">{video.title || "This video is no longer in the library"}</p>
          <FieldError id={`review-video-${index}-error`} message={field("youtubeId")} />
        </div>
        <span className="flex gap-0.5">
          <button type="button" className={ghostIconButton} aria-label={`Move video review ${number} up`} disabled={index === 0} onClick={() => onMove(index - 1)}>
            <Icon name="arrow_upward" size={18} />
          </button>
          <button type="button" className={ghostIconButton} aria-label={`Move video review ${number} down`} disabled={index === count - 1} onClick={() => onMove(index + 1)}>
            <Icon name="arrow_downward" size={18} />
          </button>
          <button type="button" className={ghostIconButton} aria-label={`Remove video review ${number}`} onClick={onRemove}>
            <Icon name="delete" size={18} />
          </button>
        </span>
      </div>
      <div className="grid gap-3 tablet:grid-cols-2">
        <div className="flex flex-col gap-1">
          <LibraryPhotoField
            name="reviewVideoCoverId"
            label="Cover photo"
            size="landscape"
            hint="Shown until the visitor allows YouTube, and on the small cards. A still from the video works well."
            initial={video.cover}
            emptyText="Required: choose the cover."
            onEdit={onEdit}
          />
          <FieldError id={`review-video-${index}-cover-error`} message={field("coverPhotoId")} />
        </div>
        <div className="flex flex-col gap-3">
          <TextField name="reviewVideoName" label="Trekker's name" defaultValue={video.name} maxLength={LIMIT.name} error={field("name")} />
          <TextField name="reviewVideoCountry" label="Country" labelNote="(optional)" defaultValue={video.country} maxLength={LIMIT.country} error={field("country")} />
        </div>
      </div>
      <TextField
        name="reviewVideoQuote"
        label="One line from the video"
        labelNote="(optional)"
        hint="Word for word, in the language they speak in the video. It is shown on every language's page as it is."
        defaultValue={video.quote}
        maxLength={LIMIT.quote}
        error={field("quote")}
      />
    </li>
  );
};
