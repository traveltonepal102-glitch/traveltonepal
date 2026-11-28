"use client";

import { Icon } from "@ttn/ui/icon";
import { cn } from "@ttn/ui/lib/utils";
import { useId, useState } from "react";

import { FormGroup } from "@/components/editor/FormGroup";
import { FieldError } from "@/components/ui/FieldError";
import { secondaryButton } from "@/components/ui/buttonStyles";
import { LibraryPhotoDialog } from "@/features/photos/components/LibraryPhotoDialog";
import { PhotoImage } from "@/features/photos/components/PhotoImage";
import type { Photo } from "@/features/photos/types";

import { REVIEW_LIMITS } from "../../constants";

type ReviewPhotosFieldProps = {
  /** The saved review's photos, in order. */
  initial: Photo[];
  reviewerName: string;
  error?: string;
  onEdit: () => void;
};

const smallButton = cn(secondaryButton, "min-h-8 px-3 text-caption");

/**
 * "Photos from the review": the photos the reviewer posted with it on Google, put in the photo library (download them
 * from the review, then upload; there is no Google API) and shown under the review's words on the website, in this
 * order. Sent with Save as photoIds, one hidden field each.
 */
export const ReviewPhotosField = ({ initial, reviewerName, error, onEdit }: ReviewPhotosFieldProps) => {
  const id = useId();
  const [photos, setPhotos] = useState(initial);
  const [isOpen, setIsOpen] = useState(false);
  const change = (next: Photo[]) => {
    setPhotos(next);
    onEdit();
  };
  const name = reviewerName.trim() || "the reviewer";

  return (
    <FormGroup title="Photos from the review" where="Under the review on the website">
      <p className="m-0 text-caption text-muted-foreground">
        The photos {name} posted with the review on Google: open the review, save each photo, then add it here. Up to {REVIEW_LIMITS.photos}, shown in this order.
      </p>
      {photos.length > 0 && (
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2 p-0">
          {photos.map((photo, index) => (
            <li key={photo.id} className="relative aspect-square overflow-hidden rounded-lg bg-brand-tint">
              <PhotoImage photo={photo} alt={`Photo ${index + 1} from the review`} sizes="96px" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => change(photos.filter((item) => item.id !== photo.id))}
                aria-label={`Remove photo ${index + 1}`}
                className="absolute top-1 right-1 inline-flex size-7 cursor-pointer items-center justify-center rounded-full border-0 bg-navy/75 text-white hover:bg-navy"
              >
                <Icon name="close" size={16} />
              </button>
              <input type="hidden" name="photoIds" value={photo.id} />
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={() => setIsOpen(true)} className={cn(smallButton, "self-start")}>
        <Icon name="add_photo_alternate" size={16} />
        {photos.length > 0 ? "Add or change photos" : "Add photos"}
      </button>
      <FieldError id={`${id}-error`} message={error} />
      {isOpen && (
        <LibraryPhotoDialog
          title={`Photos from ${name}'s review`}
          size="landscape"
          selected={photos}
          pick={{ kind: "many", max: REVIEW_LIMITS.photos, onDone: change }}
          onClose={() => setIsOpen(false)}
        />
      )}
    </FormGroup>
  );
};
