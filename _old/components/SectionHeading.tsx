import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
};

/** Intestazione standard di sezione: kicker mono, titolo, intro opzionale. */
export default function SectionHeading({ kicker, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <p className="kicker flex items-center gap-3">
          <span className="h-px w-6 bg-mint/60" aria-hidden="true" />
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-gradient mt-5 text-4xl font-semibold tracking-[-0.03em] text-balance md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
