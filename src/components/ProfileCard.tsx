"use client";

import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { profile } from "@/data/profile";
import { ArrowIcon, CheckIcon, CopyIcon, socialIcons } from "./icons";
import { Telemetry } from "./Telemetry";

const ease = [0.16, 1, 0.3, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

export function ProfileCard({ photo }: { photo: string | null }) {
  // Il bordo si illumina dove si trova il mouse: variabili CSS, niente re-render.
  function onMove(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.3, ease, delay: 0.1 }}
      onPointerMove={onMove}
      className="card relative w-full max-w-[440px] rounded-[22px]"
    >
      <motion.div variants={list} initial="hidden" animate="show">
        <motion.div
          variants={item}
          className="flex items-center justify-between border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-faint"
        >
          <span>Profilo / 01</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_1px] shadow-accent/60" />
            In formazione
          </span>
        </motion.div>

        <div className="flex flex-col gap-7 p-6 sm:p-7">
          <motion.header variants={item} className="flex items-end gap-5">
            <Avatar photo={photo} />
            <h1 className="pb-0.5 text-[2.1rem] font-medium leading-[0.95] tracking-[-0.045em] text-fg sm:text-[2.4rem]">
              {profile.name.split(" ").map((part) => (
                <span key={part} className="block">
                  {part}
                </span>
              ))}
            </h1>
          </motion.header>

          <motion.p variants={item} className="text-[17px] leading-snug text-muted">
            Aspirante ingegnere <Field />
            <br />
            <span className="text-[14px] text-faint">La specializzazione è ancora in fase di calcolo.</span>
          </motion.p>

          <motion.div variants={item}>
            <Telemetry />
          </motion.div>

          <motion.nav variants={item} aria-label="Social" className="-mx-2">
            {profile.socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-[14px] text-muted transition-colors duration-300 hover:bg-white/[0.04] hover:text-fg"
                >
                  <Icon className="size-[17px] shrink-0 text-faint transition-colors group-hover:text-fg" />
                  <span>{s.label}</span>
                  <span className="ml-auto truncate font-mono text-[12px] text-faint">{s.handle}</span>
                  <ArrowIcon className="size-3.5 shrink-0 text-faint transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              );
            })}
          </motion.nav>

          <motion.div variants={item}>
            <EmailRow />
          </motion.div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function Avatar({ photo }: { photo: string | null }) {
  return (
    <div className="relative size-[92px] shrink-0 overflow-hidden rounded-2xl bg-raised ring-1 ring-line-strong">
      {photo ? (
        <Image
          src={photo}
          alt={profile.name}
          fill
          sizes="92px"
          priority
          className="object-cover grayscale transition duration-700 hover:grayscale-0"
        />
      ) : (
        <span className="grid size-full place-items-center bg-gradient-to-b from-[#1c1c20] to-[#111113] font-mono text-xl tracking-[0.08em] text-muted">
          {profile.initials}
        </span>
      )}
    </div>
  );
}

/** "aerospaziale" ⇄ "meccatronico": ruotano perché la scelta è ancora aperta. */
function Field() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.fields.length), 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex overflow-hidden pr-1 align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.fields[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="font-serif text-[21px] italic text-fg"
        >
          {profile.fields[i]}
        </motion.span>
      </AnimatePresence>
    </span>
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
    <div className="flex items-stretch overflow-hidden rounded-xl bg-fg text-canvas">
      <a
        href={`mailto:${profile.email}`}
        className="flex min-w-0 flex-1 flex-col px-4 py-2.5 transition-colors hover:bg-white"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-black/45">Scrivimi</span>
        <span className="truncate text-[13.5px] font-medium">{profile.email}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copiata" : "Copia email"}
        className="grid w-12 shrink-0 place-items-center border-l border-black/10 text-black/60 transition hover:bg-white hover:text-black active:scale-95"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "ok" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {copied ? <CheckIcon className="size-4 text-accent" /> : <CopyIcon className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
