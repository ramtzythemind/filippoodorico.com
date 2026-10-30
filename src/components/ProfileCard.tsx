"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";
import { profile } from "@/data/profile";
import { CheckIcon, CopyIcon, MailIcon, socialIcons } from "./icons";
import { Telemetry } from "./Telemetry";

const ease = [0.16, 1, 0.3, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.45 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

export function ProfileCard({ photo }: { photo: string | null }) {
  // Tilt 3D che segue il mouse, con un riflesso di luce che si sposta sulla card.
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 140, damping: 18 });
  const sy = useSpring(my, { stiffness: 140, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgb(255 255 255 / 0.09), transparent 50%)`;

  function onMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
  }

  return (
    <div className="w-full max-w-[400px] [perspective:1100px]" data-no-launch>
      <motion.article
        initial={{ opacity: 0, y: 48, scale: 0.94, filter: "blur(14px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease, delay: 0.15 }}
        style={{ rotateX, rotateY }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="card relative rounded-[30px] px-6 pb-6 pt-8 sm:px-8 sm:pb-8"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: glare }}
        />

        <motion.div variants={list} initial="hidden" animate="show" className="relative flex flex-col gap-6">
          <motion.div variants={item}>
            <Avatar photo={photo} />
          </motion.div>

          <motion.header variants={item} className="text-center">
            <h1 className="font-display text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.03em] text-fg sm:text-[2.4rem]">
              {profile.name}
            </h1>
            <p className="mt-3 text-[15px] text-muted">
              Aspirante ingegnere <Field />
            </p>
            <p className="mt-1 font-mono text-[11px] text-faint">{"// decisione ancora in fase di calcolo…"}</p>
          </motion.header>

          <motion.div variants={item}>
            <Telemetry />
          </motion.div>

          <motion.nav variants={item} aria-label="Social" className="grid grid-cols-4 gap-2">
            {profile.socials.map((s) => {
              const Icon = socialIcons[s.id];
              return (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social social-${s.id} group flex flex-col items-center gap-1.5 rounded-2xl border border-line bg-white/[0.03] py-3 text-muted transition duration-300 ease-out-expo hover:-translate-y-1 hover:text-fg`}
                >
                  <Icon className="size-[22px] transition-transform duration-300 ease-out-expo group-hover:scale-110" />
                  <span className="text-[11px]">{s.label}</span>
                </a>
              );
            })}
          </motion.nav>

          <motion.div variants={item}>
            <EmailRow />
          </motion.div>
        </motion.div>
      </motion.article>
    </div>
  );
}

function Avatar({ photo }: { photo: string | null }) {
  return (
    <div className="relative mx-auto size-[124px]">
      {/* anello luminoso che ruota + piccolo satellite in orbita attorno alla foto */}
      <div aria-hidden className="avatar-ring absolute -inset-[3px] animate-spin-slow rounded-full" />
      <div aria-hidden className="absolute -inset-[18px] animate-orbit">
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky shadow-[0_0_12px_3px] shadow-sky/70" />
      </div>
      <div aria-hidden className="absolute -inset-[18px] rounded-full border border-dashed border-white/10" />

      <div className="relative size-full overflow-hidden rounded-full bg-raised ring-[5px] ring-canvas">
        {photo ? (
          <Image src={photo} alt={profile.name} fill sizes="124px" priority className="object-cover" />
        ) : (
          <span className="grid size-full place-items-center bg-gradient-to-br from-[#1d2a4a] to-[#0d1220] font-display text-4xl font-semibold tracking-tight text-fg">
            {profile.initials}
          </span>
        )}
      </div>
    </div>
  );
}

/** "aerospaziale" ⇄ "meccatronico": ruotano perché la scelta è ancora aperta. */
function Field() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % profile.fields.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={profile.fields[i]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="text-gradient font-medium"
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
    <div className="flex items-center gap-2 rounded-2xl border border-line bg-white/[0.03] p-1.5 pl-3.5">
      <MailIcon className="size-[18px] shrink-0 text-faint" />
      <a
        href={`mailto:${profile.email}`}
        className="min-w-0 flex-1 truncate text-[13px] text-muted transition-colors hover:text-fg"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email copiata" : "Copia email"}
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-muted transition hover:bg-white/[0.1] hover:text-fg active:scale-90"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "ok" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {copied ? <CheckIcon className="size-4 text-mint" /> : <CopyIcon className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
