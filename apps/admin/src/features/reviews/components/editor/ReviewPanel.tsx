"use client";

import { Dialog } from "@base-ui/react/dialog";
import { cn } from "@ttn/ui/lib/utils";
import { useRouter } from "next/navigation";

import { ConfirmRemoveButton } from "@/components/editor/ConfirmRemoveButton";
import type { EditorSaveAction, RemoveState } from "@/components/editor/types";
import { useEditorForm } from "@/components/editor/useEditorForm";
import { primaryButton, secondaryButton } from "@/components/ui/buttonStyles";
import { FormAlert } from "@/components/ui/FormAlert";
import { SideDrawer } from "@/components/ui/SideDrawer";

import { REVIEWS_PATH } from "../../constants";
import { businessNameOf } from "../../lib/reviewBusiness";
import type { Review, ReviewPlacement, ReviewValues, ReviewWebsite } from "../../types";
import { ReviewTextFields } from "./ReviewFields";
import { ReviewPhotosField } from "./ReviewPhotosField";
import { ReviewTextSummary } from "./ReviewTextSummary";
import { ReviewWebsitesFields } from "./ReviewWebsitesFields";

type ReviewPanelProps = {
  /** saveReview bound to the website and this review's id (null for a new review). */
  action: EditorSaveAction;
  /** The saved review; null for a new one. */
  review: Review | null;
  values: ReviewValues;
  /** Where it shows (a new review: this website). */
  placements: ReviewPlacement[];
  websites: ReviewWebsite[];
  /** The website "Working on" shows. */
  currentSiteId: string;
  /** removeReview bound to the website and this review; null without the right, and while adding. */
  removeAction: (() => Promise<RemoveState>) | null;
};

const STATUS_TONE = { saved: "text-whatsapp", unsaved: "text-saffron-ink", neutral: "text-muted-foreground" } as const;

/**
 * Add or edit one review in a drawer over the list. One Save sends everything and closes the drawer. A review added on
 * another website shows read only, with only where it shows to change.
 */
export const ReviewPanel = ({ action, review, values, placements, websites, currentSiteId, removeAction }: ReviewPanelProps) => {
  const form = useEditorForm<"review">({
    action,
    firstKey: "review",
    firstSectionWithError: () => undefined,
    isNew: !review,
  });
  const router = useRouter();
  const [status, tone] = form.saveStatus;
  const title = review ? `Review by ${review.reviewerName}` : "Add review";
  const isEditable = !review || review.addedOn === currentSiteId;
  const nameOf = (siteId: string) => websites.find((website) => website.id === siteId)?.name ?? siteId;
  const shownOn = review?.websites.length ?? 0;

  const close = () => {
    if (form.isDirty && !window.confirm("Close without saving? Your changes to this review will be lost.")) return;
    router.push(REVIEWS_PATH, { scroll: false });
  };

  return (
    <SideDrawer
      kicker={review ? "Edit review" : "New review"}
      title={title}
      status={
        <p role="status" className={cn("m-0 text-xs font-semibold", STATUS_TONE[tone])}>
          {status}
        </p>
      }
      onClose={close}
    >
      <form noValidate onSubmit={form.handleSubmit} onChange={form.markDirty} className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 py-5 max-tablet:px-5">
          {form.state.status === "error" && <FormAlert message={form.state.message} />}
          {review && isEditable && shownOn > 1 && (
            <p className="m-0 rounded-lg bg-saffron-tint px-3 py-2 text-caption text-saffron-ink">Shown on {shownOn} websites: a change to its words or photos shows on all of them.</p>
          )}
          {isEditable ? (
            <>
              <ReviewTextFields values={values} websites={websites} photo={review?.photo ?? null} errors={form.errors} onEdit={form.markDirty} />
              <ReviewPhotosField initial={review?.photos ?? []} reviewerName={values.reviewerName} error={form.errors.photoIds} onEdit={form.markDirty} />
            </>
          ) : (
            review && (
              <ReviewTextSummary review={review} addedOnName={nameOf(review.addedOn)} businessName={businessNameOf(websites, review.businessSiteId)} />
            )
          )}
          <ReviewWebsitesFields websites={websites} placements={placements} currentSiteId={currentSiteId} errors={form.errors} onEdit={form.markDirty} />
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-solid border-border px-6 py-3 max-tablet:px-5">
          {removeAction && (
            <ConfirmRemoveButton
              name={title}
              verb="delete"
              consequence={shownOn > 0 ? `It leaves every website showing it (${shownOn}). To take it off one website only, untick it instead.` : undefined}
              action={removeAction}
            />
          )}
          <span className="flex-1" />
          <Dialog.Close type="button" className={secondaryButton}>
            Cancel
          </Dialog.Close>
          <button type="submit" disabled={form.isSaving} className={primaryButton}>
            {form.isSaving ? "Saving…" : review ? "Save changes" : "Add review"}
          </button>
        </div>
      </form>
    </SideDrawer>
  );
};
