"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { githubUrl, profile } from "@/data/profile";

const OPEN_EVENT = "command-menu:open";

/** Apre la palette da qualsiasi componente client (es. il bottone nella nav). */
export function openCommandMenu() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Command = {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Links";
  hint?: string;
  run: () => void;
};

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Palette ⌘K in stile Raycast/Linear: filtro testuale, frecce, Invio.
 * Nessuna dipendenza esterna.
 */
export default function CommandMenu({ repos }: { repos: { name: string; url: string }[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      { id: "work", label: "Selected work", group: "Navigate", run: () => scrollTo("work") },
      { id: "github", label: "Open source", group: "Navigate", run: () => scrollTo("github") },
      { id: "stack", label: "Stack", group: "Navigate", run: () => scrollTo("stack") },
      { id: "contact", label: "Contact", group: "Navigate", run: () => scrollTo("contact") },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        hint: profile.email,
        run: () => {
          void navigator.clipboard?.writeText(profile.email);
          setToast("Email copied to clipboard");
        },
      },
      {
        id: "mail",
        label: "Send an email",
        group: "Actions",
        run: () => (window.location.href = `mailto:${profile.email}`),
      },
      {
        id: "gh-profile",
        label: "GitHub profile",
        group: "Links",
        hint: `@${profile.handle}`,
        run: () => window.open(githubUrl, "_blank", "noopener"),
      },
      ...repos.map<Command>((r) => ({
        id: `repo-${r.name}`,
        label: `Repository: ${r.name}`,
        group: "Links",
        run: () => window.open(r.url, "_blank", "noopener"),
      })),
    ],
    [repos],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.hint ?? ""}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  // Scorciatoia globale ⌘K / Ctrl+K e apertura via evento.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const runAt = (i: number) => {
    const cmd = filtered[i];
    if (!cmd) return;
    close();
    cmd.run();
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(active);
    } else if (e.key === "Escape") {
      close();
    }
  };

  let lastGroup: string | null = null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[16vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onMouseDown={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.9)]"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <span className="font-mono text-sm text-mint">&gt;</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Type a command or search…"
                  className="h-14 flex-1 bg-transparent text-[0.95rem] text-fg placeholder:text-faint focus:outline-none"
                  aria-controls="command-list"
                  aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
                />
                <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-faint">
                  ESC
                </kbd>
              </div>

              <ul id="command-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-faint">No results.</li>
                )}
                {filtered.map((cmd, i) => {
                  const header = cmd.group !== lastGroup ? cmd.group : null;
                  lastGroup = cmd.group;
                  return (
                    <li key={cmd.id}>
                      {header && (
                        <p className="px-3 pt-3 pb-1.5 font-mono text-[0.68rem] tracking-wider text-faint uppercase">
                          {header}
                        </p>
                      )}
                      <button
                        type="button"
                        id={`cmd-${cmd.id}`}
                        role="option"
                        aria-selected={i === active}
                        onMouseMove={() => setActive(i)}
                        onClick={() => runAt(i)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                          i === active ? "bg-white/[0.07] text-fg" : "text-muted"
                        }`}
                      >
                        <span>{cmd.label}</span>
                        {cmd.hint && <span className="font-mono text-xs text-faint">{cmd.hint}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[0.68rem] text-faint">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">⌘K toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-line-strong bg-raised px-4 py-2 text-sm text-fg shadow-xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            <span className="mr-2 text-mint">✓</span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
