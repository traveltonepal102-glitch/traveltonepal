"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Icon } from "@ttn/ui/icon";
import { useActionState, useState } from "react";

import type { EditorSaveAction, EditorSaveState } from "@/components/editor/types";
import { ghostIconButton, primaryButton, secondaryButton } from "@/components/ui/buttonStyles";
import { FormAlert } from "@/components/ui/FormAlert";
import { SideDrawer } from "@/components/ui/SideDrawer";
import { DragHandle, SortableList } from "@/components/ui/SortableList";

import type { ListOrderItem } from "./listOrder";
import { moveItem, pinnedIdsOf, splitByPins } from "./listOrder";
import { ListOrderRow } from "./ListOrderRow";

export type ListOrderPanelProps = {
  /** "Treks" or "Travel guides". */
  kicker: string;
  /** "trek" or "travel guide", for the buttons' labels. */
  noun: string;
  /** How the items that aren't pinned are ordered, e.g. "popular treks first, then A–Z". */
  usualOrder: string;
  /** A line about what stays where it is, e.g. the main trek. */
  note?: string;
  /** The website's published items, in the usual order, with their saved positions. */
  items: ListOrderItem[];
  action: EditorSaveAction;
  onClose: () => void;
};

const IDLE: EditorSaveState = { status: "idle" };
const groupTitle = "m-0 px-1 pb-1 text-[11px] font-bold tracking-widest text-muted-foreground uppercase";

/**
 * "Order on the website": the items pinned first, in order (drag a row or use its arrows, ✕ unpins it), then the
 * others in the website's usual order ("Pin" adds one at the end of the pinned list). Saved together; closes when saved.
 */
export const ListOrderPanel = ({ kicker, noun, usualOrder, note, items, action, onClose }: ListOrderPanelProps) => {
  const [pinnedIds, setPinnedIds] = useState(() => pinnedIdsOf(items));
  const [state, formAction, isSaving] = useActionState(async (previous: EditorSaveState, formData: FormData) => {
    const result = await action(previous, formData);
    if (result.status === "saved") onClose();
    return result;
  }, IDLE);
  const { pinned, others } = splitByPins(items, pinnedIds);
  const move = (from: number, to: number) => setPinnedIds(moveItem(pinnedIds, from, to));

  return (
    <SideDrawer kicker={kicker} title="Order on the website" onClose={onClose}>
      <form action={formAction} className="flex min-h-0 flex-1 flex-col">
        {pinnedIds.map((id) => (
          <input key={id} type="hidden" name="itemId" value={id} />
        ))}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5">
          {state.status === "error" && <FormAlert message={state.message} />}
          <p className="m-0 text-caption text-muted-foreground">
            Pin the {noun}s to show first on the website, in your order. The others follow: {usualOrder}. A new {noun} joins the others by itself.
            {note && ` ${note}`}
          </p>

          <section className="flex flex-col gap-1.5" aria-labelledby="pinned-heading">
            <h3 id="pinned-heading" className={groupTitle}>
              Shown first ({pinned.length})
            </h3>
            {pinned.length === 0 ? (
              <p className="m-0 rounded-md border border-dashed border-line-strong px-4 py-5 text-center text-caption text-muted-foreground">
                Nothing pinned: the website shows {usualOrder}. Use “Pin” below.
              </p>
            ) : (
              <SortableList items={pinned.map((item) => ({ key: item.id, item }))} itemLabel={({ item }) => item.name} onMove={move} className="gap-1.5">
                {({ item }, index, handle) => (
                  <ListOrderRow
                    item={item}
                    start={
                      <>
                        <DragHandle {...handle} />
                        <span className="w-5 flex-none text-right text-xs font-bold text-subtle">{index + 1}</span>
                      </>
                    }
                  >
                    <button type="button" className={ghostIconButton} aria-label={`Move ${item.name} up`} disabled={index === 0} onClick={() => move(index, index - 1)}>
                      <Icon name="arrow_upward" size={18} />
                    </button>
                    <button type="button" className={ghostIconButton} aria-label={`Move ${item.name} down`} disabled={index === pinned.length - 1} onClick={() => move(index, index + 1)}>
                      <Icon name="arrow_downward" size={18} />
                    </button>
                    <button type="button" className={ghostIconButton} aria-label={`Unpin ${item.name}`} onClick={() => setPinnedIds(pinnedIds.filter((id) => id !== item.id))}>
                      <Icon name="close" size={18} />
                    </button>
                  </ListOrderRow>
                )}
              </SortableList>
            )}
          </section>

          {others.length > 0 && (
            <section className="flex flex-col gap-1.5" aria-labelledby="others-heading">
              <h3 id="others-heading" className={groupTitle}>
                Then, in the usual order ({others.length})
              </h3>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {others.map((item) => (
                  <li key={item.id}>
                    <ListOrderRow item={item}>
                      <button type="button" className={secondaryButton} aria-label={`Pin ${item.name}`} onClick={() => setPinnedIds([...pinnedIds, item.id])}>
                        <Icon name="add" size={18} />
                        Pin
                      </button>
                    </ListOrderRow>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-solid border-border px-6 py-3 max-tablet:px-5">
          <Dialog.Close type="button" className={secondaryButton}>
            Cancel
          </Dialog.Close>
          <button type="submit" disabled={isSaving} className={`${primaryButton} disabled:cursor-wait disabled:opacity-60`}>
            {isSaving ? "Saving…" : "Save order"}
          </button>
        </div>
      </form>
    </SideDrawer>
  );
};
