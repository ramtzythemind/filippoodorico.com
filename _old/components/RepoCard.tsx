import { profile } from "@/data/profile";
import { languageColors, timeAgo, type Repo } from "@/lib/github";
import { ArrowUpRight, ForkIcon, StarIcon } from "./icons";

/** Card di una repo GitHub. Il badge "new" compare nelle prime due settimane. */
export default function RepoCard({ repo: r }: { repo: Repo }) {
  return (
    <li>
      <a
        href={r.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-line-strong hover:bg-raised/60"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex min-w-0 items-center gap-2 font-mono text-sm">
            <span className="shrink-0 text-faint">{profile.handle}/</span>
            <span className="truncate font-medium text-fg">{r.name}</span>
            {r.isNew && (
              <span className="shrink-0 rounded-full bg-mint/10 px-2 py-0.5 text-[0.65rem] text-mint">
                new
              </span>
            )}
          </span>
          <ArrowUpRight className="size-4 shrink-0 text-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">
          {r.description ?? "No description yet."}
        </p>

        {r.topics.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {r.topics.slice(0, 4).map((t) => (
              <li key={t} className="rounded-md bg-sky/10 px-2 py-0.5 font-mono text-[0.68rem] text-sky">
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-4 pt-6 font-mono text-xs text-muted">
          {r.language && (
            <span className="flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-full"
                style={{ background: languageColors[r.language] ?? "#6b7280" }}
              />
              {r.language}
            </span>
          )}
          <span className="flex items-center gap-1 tabular-nums">
            <StarIcon className="size-3.5" />
            {r.stargazers_count}
          </span>
          <span className="flex items-center gap-1 tabular-nums">
            <ForkIcon className="size-3.5" />
            {r.forks_count}
          </span>
          <span className="ml-auto text-faint">{timeAgo(r.pushed_at)}</span>
        </div>
      </a>
    </li>
  );
}
