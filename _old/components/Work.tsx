import { featured, githubUrl, profile } from "@/data/profile";
import { languageColors, timeAgo, type Repo, type RoadmapItem } from "@/lib/github";
import { ArrowRight, ArrowUpRight, GitHubIcon, StarIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotlightCard from "./SpotlightCard";
import VectorField from "./VectorField";

type WorkProps = {
  curvdb: Repo | null;
  roadmap: RoadmapItem[];
};

function Tag({ children }: { children: string }) {
  return (
    <li className="rounded-full border border-line bg-raised/60 px-2.5 py-1 font-mono text-[0.7rem] text-muted">
      {children}
    </li>
  );
}

export default function Work({ curvdb, roadmap }: WorkProps) {
  const [engine, site] = featured;
  const done = roadmap.filter((r) => r.done).length;
  const progress = roadmap.length ? Math.round((done / roadmap.length) * 100) : 0;
  const repoUrl = curvdb?.html_url ?? `${githubUrl}/${engine.repo}`;

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          kicker="Selected work"
          title="Things I'm building."
          intro="Open source first. Every number on these cards is pulled live from GitHub."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3 [&>*]:min-w-0">
          {/* ---------------- CurveDB: card principale ---------------- */}
          <Reveal className="lg:col-span-3">
            <SpotlightCard>
              <div className="grid grid-cols-1 gap-10 p-7 md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] [&>*]:min-w-0 lg:gap-14">
                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-line-strong bg-raised font-mono text-sm text-mint">
                      db
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">{engine.title}</h3>
                      <p className="text-sm text-muted">{engine.tagline}</p>
                    </div>
                  </div>

                  <p className="mt-6 leading-relaxed text-pretty text-muted">{engine.description}</p>

                  {/* Metadati live dalla repo */}
                  <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
                    {curvdb?.language && (
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">Language</dt>
                        <span
                          className="size-2.5 rounded-full"
                          style={{ background: languageColors[curvdb.language] ?? "#888" }}
                        />
                        <dd>{curvdb.language}</dd>
                      </div>
                    )}
                    {curvdb && (
                      <div className="flex items-center gap-1.5">
                        <dt className="sr-only">Stars</dt>
                        <StarIcon className="size-3.5" />
                        <dd className="tabular-nums">{curvdb.stargazers_count}</dd>
                      </div>
                    )}
                    {curvdb?.license && (
                      <div>
                        <dt className="sr-only">License</dt>
                        <dd>{curvdb.license.spdx_id}</dd>
                      </div>
                    )}
                    {curvdb && (
                      <div>
                        <dt className="sr-only">Last push</dt>
                        <dd>pushed {timeAgo(curvdb.pushed_at)}</dd>
                      </div>
                    )}
                  </dl>

                  {/* Roadmap letta dal README */}
                  {roadmap.length > 0 && (
                    <div className="mt-8 rounded-2xl border border-line bg-canvas/50 p-5">
                      <div className="flex items-center justify-between">
                        <p className="kicker">Roadmap</p>
                        <p className="font-mono text-xs text-muted tabular-nums">
                          {done}/{roadmap.length} · {progress}%
                        </p>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-mint to-sky"
                          style={{ width: `${Math.max(progress, 4)}%` }}
                        />
                      </div>
                      <ol className="mt-4 space-y-2 text-sm">
                        {roadmap.map((item, i) => {
                          const current = !item.done && roadmap.findIndex((r) => !r.done) === i;
                          return (
                            <li key={item.label} className="flex items-center gap-3">
                              <span
                                className={`grid size-4 shrink-0 place-items-center rounded-full border text-[0.6rem] ${
                                  item.done
                                    ? "border-mint bg-mint text-canvas"
                                    : current
                                      ? "border-sky text-sky"
                                      : "border-line-strong text-transparent"
                                }`}
                              >
                                {item.done ? "✓" : current ? "•" : ""}
                              </span>
                              <span className={item.done ? "text-fg" : current ? "text-fg" : "text-faint"}>
                                {item.label}
                              </span>
                              {current && (
                                <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-sky/10 px-2 py-0.5 font-mono text-[0.65rem] text-sky">
                                  in progress
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-fg px-4 py-2.5 text-sm font-medium text-canvas transition-opacity hover:opacity-85"
                    >
                      <GitHubIcon className="size-4" />
                      View repository
                    </a>
                    <ul className="flex flex-wrap gap-2">
                      {engine.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col justify-center rounded-2xl border border-line bg-canvas/60 p-5 md:p-6">
                  <div className="mb-4 flex items-center justify-between font-mono text-xs text-faint">
                    <span>curvdb::search(query, k = 5)</span>
                    <span className="text-mint">phase 4 preview</span>
                  </div>
                  <VectorField />
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* ---------------- Questo sito ---------------- */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <SpotlightCard className="h-full">
              <div className="flex h-full flex-col p-7 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{site.title}</h3>
                    <p className="text-sm text-muted">{site.tagline}</p>
                  </div>
                  {site.href && (
                    <a
                      href={site.href}
                      className="grid size-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-white/30 hover:text-fg"
                      aria-label={`Open ${site.title}`}
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
                <p className="mt-5 max-w-xl leading-relaxed text-pretty text-muted">{site.description}</p>

                <pre className="mt-7 overflow-x-auto rounded-2xl border border-line bg-canvas/70 p-5 font-mono text-[0.78rem] leading-6">
                  <code>
                    <span className="text-faint">{"// src/lib/github.ts"}</span>
                    {"\n"}
                    <span className="text-sky">const</span> res = <span className="text-sky">await</span>{" "}
                    <span className="text-mint">fetch</span>(url, {"{"}
                    {"\n  "}next: {"{"} revalidate: <span className="text-[#dea584]">3600</span>, tags: [
                    <span className="text-[#a5d6a7]">&quot;github&quot;</span>] {"}"},
                    {"\n"}
                    {"}"});
                  </code>
                </pre>

                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {site.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* ---------------- CTA ---------------- */}
          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="group relative flex h-full min-h-72 flex-col justify-between overflow-hidden rounded-3xl border border-dashed border-line-strong p-7 transition-colors hover:border-mint/50 md:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-16 size-56 rounded-full bg-[radial-gradient(closest-side,rgba(78,240,176,0.16),transparent)] transition-transform duration-700 ease-out-expo group-hover:scale-125"
              />
              <p className="kicker">Next slot</p>
              <div className="relative">
                <h3 className="text-2xl font-semibold tracking-tight text-balance">
                  Your product could be the next card here.
                </h3>
                <p className="mt-3 text-sm text-muted">
                  MVPs, dashboards, AI features, performance rescues.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-mint">
                  Start a conversation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-faint">
            More on{" "}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
            >
              github.com/{profile.handle}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
