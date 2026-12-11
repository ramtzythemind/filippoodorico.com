"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Link = { href: string; label: string };

export default function MobileMenu({ links }: { links: Link[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Chiudi menu" : "Apri menu"}
        className="-mr-3 flex h-11 w-11 items-center justify-center"
      >
        <span className="relative block h-3 w-6">
          <span
            className={`absolute left-0 h-px w-6 bg-current transition-transform duration-200 ${open ? "top-1.5 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 h-px w-6 bg-current transition-transform duration-200 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
          />
        </span>
      </button>

      {open &&
        createPortal(
          <div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-black md:hidden"
          >
            <ul className="list-none px-5 pt-4">
              {links.map((l) => (
                <li key={l.href} className="border-b border-[#1a1a1a]">
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-5 text-2xl font-extralight tracking-tight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>,
          document.body,
        )}
    </div>
  );
}
