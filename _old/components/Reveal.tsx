"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Ritardo in secondi: serve a scaglionare più elementi nella stessa riga. */
  delay?: number;
  /** Distanza di partenza in px. Più è piccola, più l'effetto è discreto. */
  y?: number;
  className?: string;
  /** Elemento HTML da renderizzare (default: div). */
  as?: "div" | "section" | "li" | "p" | "span";
};

/**
 * Wrapper riutilizzabile: fade-in + slide-up quando l'elemento entra in
 * viewport, una sola volta. L'easing è lo stesso usato nei CSS (--ease-out-expo)
 * così tutto il sito si muove con la stessa "mano".
 */
export default function Reveal({
  children,
  delay = 0,
  y = 20,
  className,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  // Con "riduci movimento" attivo mostriamo il contenuto senza traslazioni.
  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
