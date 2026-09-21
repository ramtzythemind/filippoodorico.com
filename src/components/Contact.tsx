"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { ArrowUpRight, CheckIcon, CopyIcon } from "./icons";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface px-6 py-20 text-center md:px-16 md:py-28">
          {/* Sfondo: griglia + alone menta dal basso */}
          <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 rotate-180" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(78,240,176,0.2),transparent)]"
          />

          <div className="relative">
            <p className="kicker">Contact</p>
            <h2 className="text-gradient mx-auto mt-6 max-w-3xl text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
              Have an idea? Let&apos;s ship it.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg text-pretty text-muted">
              Freelance projects, early-stage teams or a technical second opinion. I usually
              reply within a day.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-fg px-6 py-3.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
              >
                Send an email
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-3 rounded-xl border border-line-strong bg-canvas/60 px-5 py-3.5 font-mono text-sm text-muted transition-colors hover:border-white/25 hover:text-fg"
                aria-label="Copy email address"
              >
                {profile.email}
                {copied ? (
                  <CheckIcon className="size-4 text-mint" />
                ) : (
                  <CopyIcon className="size-4" />
                )}
              </button>
            </div>
            <p aria-live="polite" className="mt-3 h-5 font-mono text-xs text-mint">
              {copied ? "Copied to clipboard" : ""}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
