import { githubUrl, profile } from "@/data/profile";
import {
  languageColors,
  timeAgo,
  type Contributions,
  type GitHubUser,
  type Repo,
} from "@/lib/github";
import ContributionGraph from "./ContributionGraph";
import RepoCard from "./RepoCard";
import RepoGrid from "./RepoGrid";
import { ArrowUpRight, GitHubIcon } from "./icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type OpenSourceProps = {
  user: GitHubUser | null;
  repos: Repo[];
  languages: { name: string; percent: number }[];
  contributions: Contributions | null;
};

export default function OpenSource({ user, repos, languages, contributions }: OpenSourceProps) {
  const since = user ? new Date(user.created_at).getFullYear() : null;

  const stats = [
    { label: "Public repos", value: repos.length },
    { label: "Top language", value: languages[0]?.name ?? "—" },
    { label: "Last push", value: repos[0] ? timeAgo(repos[0].pushed_at) : "—" },
    { label: "On GitHub since", value: since ?? "—" },
  ];

  return (
    <section id="github" className="relative border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            kicker="Open source"
            title="Built in public."
            intro="Every public repository I create lands here automatically — straight from the GitHub API, rendered on the server."
          />
          <Reveal delay={0.1}>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-3 rounded-2xl border border-line-strong bg-raised/60 p-2 pr-4 transition-colors hover:border-white/25"
            >
              {user?.avatar_url ? (
                // Avatar remoto piccolissimo: <img> evita la config remotePatterns.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`${user.avatar_url}&s=80`}
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 rounded-xl"
                />
              ) : (
                <GitHubIcon className="size-9 p-2" />
              )}
              <span className="text-sm">
                <span className="block font-medium text-fg">{user?.name ?? profile.name}</span>
                <span className="block font-mono text-xs text-muted">@{profile.handle}</span>
              </span>
              <ArrowUpRight className="ml-2 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        {/* Numeri */}
        <Reveal delay={0.05}>
          <dl className="mt-14 grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4 [&>div]:bg-surface">
            {stats.map((s) => (
              <div key={s.label} className="p-6 md:p-8">
                <dt className="kicker">{s.label}</dt>
                <dd className="mt-3 text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Grafico contributi (solo con GITHUB_TOKEN) */}
        {contributions && (
          <Reveal delay={0.05}>
            <ContributionGraph data={contributions} />
          </Reveal>
        )}

        {/* Linguaggi: barra unica con legenda in linea */}
        <Reveal delay={0.05}>
          <div className="mt-4 rounded-3xl border border-line bg-surface p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
              <p className="kicker">Languages</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {languages.slice(0, 6).map((l) => (
                  <li key={l.name} className="flex items-center gap-2">
                    <span
                      className="size-2.5 rounded-full"
                      style={{ background: languageColors[l.name] ?? "#6b7280" }}
                    />
                    <span className="text-fg">{l.name}</span>
                    <span className="font-mono text-xs text-muted tabular-nums">
                      {l.percent.toFixed(1)}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 flex h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              {languages.map((l) => (
                <span
                  key={l.name}
                  title={`${l.name} ${l.percent.toFixed(1)}%`}
                  style={{
                    width: `${l.percent}%`,
                    background: languageColors[l.name] ?? "#6b7280",
                  }}
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Repository: tutte quelle pubbliche, le più recenti per prime */}
        <Reveal delay={0.1}>
          <div className="mt-4">
            <RepoGrid initial={6} total={repos.length}>
              {repos.map((r) => (
                <RepoCard key={r.name} repo={r} />
              ))}
              {/* Riempitivo quando le repo pubbliche sono poche */}
              {repos.length < 3 && (
                <li className="flex flex-col justify-center rounded-3xl border border-dashed border-line-strong p-6">
                  <p className="font-mono text-sm text-muted">
                    <span className="text-mint">$</span> git init next-project
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-faint">
                    New public repositories show up here automatically. Most client work lives
                    in private repos — happy to walk you through it on a call.
                  </p>
                </li>
              )}
            </RepoGrid>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
