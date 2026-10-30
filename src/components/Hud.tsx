"use client";

import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { useNow } from "@/lib/useNow";

/** Scritte "da mission control" negli angoli dello schermo. */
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
      transition={{ duration: 1.2, delay: 1 }}
      className="pointer-events-none fixed inset-0 z-20 font-mono text-[10.5px] uppercase tracking-[0.18em] text-faint"
    >
      <div className="absolute left-4 top-4 sm:left-6 sm:top-5">
        <span className="text-muted">FO-08</span> / mission control
      </div>
      <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-6 sm:top-5">
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint/70" />
          <span className="relative size-1.5 rounded-full bg-mint" />
        </span>
        <span className="tabular-nums">{time}</span>
        <span className="hidden sm:inline">· {profile.location}</span>
      </div>
      <div className="absolute inset-x-0 bottom-4 text-center normal-case tracking-[0.06em] sm:bottom-5">
        clicca ovunque per lanciare un razzo ↑
      </div>
    </motion.div>
  );
}
