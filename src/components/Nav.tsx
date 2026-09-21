"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { githubUrl } from "@/data/profile";
import { GitHubIcon, StarIcon } from "./icons";
import { openCommandMenu } from "./CommandMenu";

const links = [
  { label: "Work", href: "#work" },
  { label: "Open source", href: "#github" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

/**
 * Nav a "pillola" flottante: a riposo è larga e trasparente, dopo lo scroll
 * si stringe e prende un velo sfocato, come le landing delle startup.
 */
export default function Nav({ stars }: { stars: number }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-3 z-50 flex justify-center px-4"
    >
      <nav
        className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-3 py-2 transition-all duration-500 ease-out-expo md:px-4 ${
          scrolled
            ? "max-w-3xl border-line-strong bg-surface/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "max-w-6xl border-transparent bg-transparent"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5 font-mono text-sm">
          <span className="grid size-7 place-items-center rounded-lg border border-line-strong bg-raised text-mint transition-colors group-hover:border-mint/50">
            &gt;_
          </span>
          <span className="hidden text-fg sm:inline">filippo.odorico</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-1.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            className="flex items-center gap-2 rounded-lg border border-line bg-raised/60 px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-fg"
            aria-label="Open command menu"
          >
            <span className="hidden sm:inline">Search</span>
            <kbd className="font-mono text-[0.7rem] text-faint">⌘K</kbd>
          </button>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-fg px-3 py-1.5 text-xs font-medium text-canvas transition-opacity hover:opacity-85"
          >
            <GitHubIcon className="size-3.5" />
            <span className="hidden sm:inline">GitHub</span>
            {stars > 0 && (
              <span className="flex items-center gap-1 border-l border-canvas/20 pl-2 tabular-nums">
                <StarIcon className="size-3" />
                {stars}
              </span>
            )}
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
