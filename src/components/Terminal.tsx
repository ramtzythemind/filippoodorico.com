"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export type TerminalLine =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; tone?: "muted" | "mint" | "sky" };

/**
 * Finta sessione di shell che si "digita" da sola: i comandi compaiono
 * carattere per carattere, l'output tutto insieme. Con riduci-movimento
 * attivo mostra subito lo stato finale.
 */
export default function Terminal({ lines }: { lines: TerminalLine[] }) {
  const reduce = useReducedMotion();
  // `step` = indice della riga in corso, `chars` = caratteri digitati di quella riga.
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);

  const finished = reduce || step >= lines.length;

  useEffect(() => {
    if (finished) return;
    const line = lines[step];

    if (line.kind === "cmd" && chars < line.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 28 + Math.random() * 45);
      return () => clearTimeout(t);
    }

    const pause = line.kind === "cmd" ? 260 : 140;
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setChars(0);
    }, step === 0 && chars === 0 ? 700 : pause);
    return () => clearTimeout(t);
  }, [step, chars, lines, finished]);

  const visible = finished ? lines.length : step + 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Alone dietro la finestra */}
      <div
        aria-hidden="true"
        className="absolute -inset-px rounded-2xl bg-gradient-to-b from-mint/30 via-sky/10 to-transparent opacity-60 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-surface/90 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ml-3 font-mono text-xs text-faint">~/filippo — zsh</span>
        </div>

        <pre
          className="min-h-[19rem] overflow-x-auto p-5 font-mono text-[0.8rem] leading-6 md:text-[0.85rem]"
          aria-label="Terminal session"
        >
          {lines.slice(0, visible).map((line, i) => {
            const isCurrent = !finished && i === step;

            if (line.kind === "cmd") {
              const text = isCurrent ? line.text.slice(0, chars) : line.text;
              return (
                <div key={i} className="text-fg">
                  <span className="text-mint">❯ </span>
                  {text}
                  {isCurrent && <Caret />}
                </div>
              );
            }

            const tone =
              line.tone === "mint" ? "text-mint" : line.tone === "sky" ? "text-sky" : "text-muted";
            return (
              <div key={i} className={tone}>
                {line.text}
              </div>
            );
          })}
          {finished && (
            <div className="text-fg">
              <span className="text-mint">❯ </span>
              <Caret />
            </div>
          )}
        </pre>
      </div>
    </motion.div>
  );
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-mint/80"
    />
  );
}
