"use client";

import { useState, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";

export function FilterDrawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="filter-drawer">
      <button className="filter-drawer-trigger" onClick={() => setOpen(true)} type="button"><SlidersHorizontal size={15} /> Filters</button>
      <div className={`filter-drawer-panel${open ? " filter-drawer-panel-open" : ""}`}>
        <button aria-label="Close filters" className="filter-drawer-close" onClick={() => setOpen(false)} type="button"><X size={19} /></button>
        {children}
      </div>
    </div>
  );
}
