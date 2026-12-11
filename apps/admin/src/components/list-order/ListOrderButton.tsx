"use client";

import { Icon } from "@ttn/ui/icon";
import { useState } from "react";

import { secondaryButton } from "@/components/ui/buttonStyles";

import type { ListOrderPanelProps } from "./ListOrderPanel";
import { ListOrderPanel } from "./ListOrderPanel";

export type ListOrderProps = Omit<ListOrderPanelProps, "onClose">;

/** "Order on the website" beside "Add trek" / "Add travel guide": opens the panel that pins what the website shows first. */
export const ListOrderButton = (props: ListOrderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)} className={secondaryButton}>
        <Icon name="format_list_numbered" size={18} />
        Order on the website
      </button>
      {isOpen && <ListOrderPanel {...props} onClose={() => setIsOpen(false)} />}
    </>
  );
};
