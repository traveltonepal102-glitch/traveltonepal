import { Icon } from "@ttn/ui/icon";
import type { ReactNode } from "react";

import { PhotoImage } from "@/features/photos/components/PhotoImage";

import type { ListOrderItem } from "./listOrder";

type ListOrderRowProps = {
  item: ListOrderItem;
  /** Before the photo, e.g. the drag handle and the place number. */
  start?: ReactNode;
  /** At the end, e.g. the arrows or "Pin". */
  children: ReactNode;
};

/** One trek or travel guide in "Order on the website": its photo, name and short line, with its buttons. */
export const ListOrderRow = ({ item, start, children }: ListOrderRowProps) => (
  <div className="flex items-center gap-2.5 rounded-md border border-solid border-border bg-surface py-1.5 pr-1.5 pl-1">
    {start}
    <span className="flex aspect-4/3 w-14 flex-none items-center justify-center overflow-hidden rounded-sm bg-page text-subtle">
      {item.cover ? <PhotoImage photo={item.cover} alt="" sizes="56px" className="block h-full w-full object-cover" /> : <Icon name="landscape" size={20} />}
    </span>
    <span className="min-w-0 flex-1">
      <strong className="block truncate text-body-sm text-ink">{item.name}</strong>
      <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
    </span>
    <div className="flex flex-none items-center gap-0.5">{children}</div>
  </div>
);
