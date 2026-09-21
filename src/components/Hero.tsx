import * as motion from "motion/react-client";
import { githubUrl, profile } from "@/data/profile";
import { ArrowRight, GitHubIcon } from "./icons";
import Terminal, { type TerminalLine } from "./Terminal";

const ease = [0.16, 1, 0.3, 1] as const;

/** Entrata scaglionata dei blocchi dell'hero. */
function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 18, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease },
  };
}

type HeroProps = {
  /** Prossima fase della roadmap di CurveDB, letta dal README. */
  currentlyBuilding?: string;
};

export default function Hero({ currentlyBuilding }: HeroProps) {
  const lines: TerminalLine[] = [
    { kind: "cmd", text: "whoami" },
    { kind: "out", text: `${profile.name.toLowerCase()} — ${profile.role.toLowerCase()}` },
    { kind: "cmd", text: "cat stack.txt" },
    { kind: "out", text: "next.js · react · typescript · rust · python · c++", tone: "sky" },
    { kind: "cmd", text: "cargo build --release -p curvdb" },
    { kind: "out", text: "   Compiling curvdb v0.1.0" },
    { kind: "out", text: "    Finished `release` profile [optimized]", tone: "mint" },
    ...(currentlyBuilding
      ? ([
          { kind: "cmd", text: "git log -1 --format=%s" },
          { kind: "out", text: `wip: ${currentlyBuilding.toLowerCase()}` },
        ] as TerminalLine[])
      : []),
    { kind: "cmd", text: "status" },
    {
      kind: "out",
      text: profile.available ? "● available for new projects" : "● heads-down, booked",
      tone: "mint",
    },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      {/* Sfondo: griglia sfumata + due aloni colorati */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(78,240,176,0.14),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(122,162,255,0.12),transparent)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 [&>*]:min-w-0 items-center gap-16 px-5 md:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <motion.a
            {...rise(0.05)}
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/60 py-1 pr-3 pl-1.5 text-xs text-muted backdrop-blur transition-colors hover:border-mint/40 hover:text-fg"
          >
            <span className="flex items-center gap-2 rounded-full bg-mint/10 px-2 py-0.5 text-mint">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-pulse-ring rounded-full bg-mint" />
                <span className="relative inline-flex size-1.5 rounded-full bg-mint" />
              </span>
              {profile.available ? "Available" : "Booked"}
            </span>
            Taking on new projects
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            {...rise(0.12)}
            className="text-gradient mt-7 text-[clamp(2.75rem,6.4vw,5rem)] leading-[1.02] font-semibold tracking-[-0.045em] text-balance"
          >
            I build software that ships fast{" "}
            <span className="text-accent">and doesn&apos;t break.</span>
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted"
          >
            I&apos;m Filippo — a full-stack developer from {profile.location}. I craft web
            products with <span className="text-fg">Next.js &amp; TypeScript</span>, wire{" "}
            <span className="text-fg">LLMs</span> into real workflows, and go down to{" "}
            <span className="text-fg">Rust</span> when performance matters.
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-fg px-5 py-3 text-sm font-medium text-canvas transition-transform active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              See my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface/60 px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-white/25 hover:bg-raised"
            >
              <GitHubIcon className="size-4" />
              @{profile.handle}
            </a>
          </motion.div>
        </div>

        <Terminal lines={lines} />
      </div>
    </section>
  );
}
