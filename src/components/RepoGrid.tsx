"use client";

import { Children, useState, type ReactNode } from "react";

/**
 * Griglia delle repo: le card arrivano già renderizzate dal server,
 * qui decidiamo solo quante mostrarne finché non si clicca "Show all".
 */
export default function RepoGrid({
  children,
  initial,
  total,
}: {
  children: ReactNode;
  initial: number;
  total: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const items = Children.toArray(children);
  const visible = expanded ? items : items.slice(0, initial);

  return (
    <>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
        {visible}
      </ul>
      {total > initial && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className="rounded-xl border border-line-strong bg-raised/60 px-4 py-2 text-sm text-muted transition-colors hover:border-white/25 hover:text-fg"
          >
            {expanded ? "Show less" : `Show all ${total} repositories`}
          </button>
        </div>
      )}
    </>
  );
}
