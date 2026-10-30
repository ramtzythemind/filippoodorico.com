"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { useNow } from "@/lib/useNow";

/** Cornice da tavola tecnica: crocini agli angoli, sigla e ora locale. */
export function Hud() {
  const now = useNow(1000);
  const time =
    now === null
      ? "--:--:--"
      : new Date(now).toLocaleTimeString("it-IT", { timeZone: profile.timeZone, hour12: false });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, delay: 0.9 }}
      className="pointer-events-none fixed inset-0 z-20 font-mono text-[10px] uppercase tracking-[0.18em] text-faint"
    >
      <Mark className="left-3 top-3 sm:left-5 sm:top-5" />
      <Mark className="right-3 top-3 sm:right-5 sm:top-5" />
      <Mark className="bottom-3 left-3 sm:bottom-5 sm:left-5" />
      <Mark className="bottom-3 right-3 sm:bottom-5 sm:right-5" />

      <div className="absolute left-8 top-[18px] sm:left-11 sm:top-[26px]">
        <span className="text-muted">{profile.initials}</span>
        <span className="mx-2">—</span>Portfolio
      </div>
      <div className="absolute right-8 top-[18px] tabular-nums sm:right-11 sm:top-[26px]">
        {profile.location} <span className="mx-1">·</span> <span className="text-muted">{time}</span>
      </div>
      <div className="absolute bottom-[18px] left-8 hidden sm:bottom-[26px] sm:left-11 sm:block">
        Scala 1:1
      </div>
      <div className="absolute bottom-[18px] right-8 hidden sm:bottom-[26px] sm:right-11 sm:block">
        Rev. {new Date().getFullYear()}
      </div>
    </motion.div>
  );
}

function Mark({ className }: { className: string }) {
  return (
    <span aria-hidden className={`absolute size-3 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/25" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/25" />
    </span>
  );
}
