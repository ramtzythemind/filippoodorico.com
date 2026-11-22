"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowIcon, CheckIcon, CopyIcon, socialIcons } from "./icons";
import { Telemetry } from "./Telemetry";

/** The profile card. */
export function ProfileCard({ photo }: { photo: string | null }) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="w-full max-w-[min(100%,420px)] border border-line-strong bg-canvas/95 backdrop-blur-md sm:max-w-[440px]"
    >
      <header className="flex flex-col items-center gap-4 border-b border-line-strong p-4 text-center sm:flex-row sm:items-end sm:gap-5 sm:p-6 sm:text-left">
        <Avatar photo={photo} />
        <div className="min-w-0">
          <h1 className="text-[1.75rem] font-medium leading-[0.95] tracking-[-0.04em] text-fg sm:text-[2rem] md:text-[2.25rem]">
            {profile.name.split(" ").map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))}
          </h1>
          <p className="mt-3 text-[15px] leading-snug text-muted">
            Aspiring {profile.fields.join(" or ")} engineer.
          </p>
        </div>
      </header>

      <Telemetry />

      <nav aria-label="Social" className="border-b border-line-strong">
        {profile.socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 border-b border-line px-4 py-2.5 text-[13px] text-muted transition-colors last:border-b-0 hover:text-fg sm:gap-3 sm:px-6 sm:text-[14px]"
            >
              <Icon className="size-4 shrink-0 text-faint group-hover:text-fg" />
              <span>{s.label}</span>
              <span className="ml-auto truncate font-mono text-[11px] text-faint sm:text-[12px]">{s.handle}</span>
              <ArrowIcon className="size-3.5 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          );
        })}
      </nav>

      <EmailRow />
    </motion.article>
  );
}

function Avatar({ photo }: { photo: string | null }) {
  return (
    <div className="relative size-[88px] shrink-0 overflow-hidden border border-line-strong bg-raised">
      {photo ? (
        <Image src={photo} alt={profile.name} fill sizes="88px" priority className="object-cover" />
      ) : (
        <span className="grid size-full place-items-center font-mono text-xl tracking-[0.08em] text-muted">
          {profile.initials}
        </span>
      )}
    </div>
  );
}

function EmailRow() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <div className="flex items-stretch bg-fg text-canvas">
      <a
        href={`mailto:${profile.email}`}
        className="flex min-w-0 flex-1 flex-col px-4 py-3 transition-colors hover:bg-white sm:px-6"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/45">Email me</span>
        <span className="truncate text-[13.5px] font-medium">{profile.email}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copied" : "Copy email"}
        className="grid w-14 shrink-0 place-items-center border-l border-black/10 text-black/60 transition-colors hover:bg-white hover:text-black"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "ok" : "copy"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? <CheckIcon className="size-4 text-accent" /> : <CopyIcon className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
