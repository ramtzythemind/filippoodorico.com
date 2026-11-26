import type { Activity, Day } from "@/lib/github";
import { profile } from "@/data/profile";
import { ArrowIcon, GitHubIcon } from "./icons";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;

const github = profile.socials.find((s) => s.id === "github")!;

/** Columns of 7 days, the first one padded so every column starts on Sunday. */
function toWeeks(days: Day[]): (Day | null)[][] {
  if (days.length === 0) return [];
  const pad = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

/** 0 for empty days, 1–4 by quartile of the non-empty ones. */
function levels(days: Day[]) {
  const sorted = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  const q = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))] ?? 1;
  const [q1, q2, q3] = [q(0.25), q(0.5), q(0.75)];
  return (count: number) => (count === 0 ? 0 : count <= q1 ? 1 : count <= q2 ? 2 : count <= q3 ? 3 : 4);
}

const FILL = [
  "rgb(220 228 255 / 0.07)",
  "rgb(255 106 43 / 0.28)",
  "rgb(255 106 43 / 0.5)",
  "rgb(255 106 43 / 0.75)",
  "rgb(255 106 43 / 1)",
];

function formatDate(iso: string) {
  const [, m, d] = iso.slice(0, 10).split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]}`;
}

/** Month index to print above each column, or null; skips labels that would collide. */
function monthLabels(weeks: (Day | null)[][]) {
  let lastMonth = -1;
  let lastX = -Infinity;
  return weeks.map((week, x) => {
    const first = week.find(Boolean);
    if (!first) return null;
    const month = Number(first.date.slice(5, 7)) - 1;
    const show = month !== lastMonth && x * STEP - lastX > 32 && x < weeks.length - 2;
    lastMonth = month;
    if (!show) return null;
    lastX = x * STEP;
    return month;
  });
}

/**
 * `label` is the month font size in viewBox units: the full year is drawn smaller,
 * so it needs bigger units to land at the same ~9px on screen.
 */
function Heatmap({
  weeks,
  level,
  label,
  className,
}: {
  weeks: (Day | null)[][];
  level: (n: number) => number;
  label: number;
  className: string;
}) {
  const TOP = label + 7;
  const width = weeks.length * STEP - GAP;
  const height = TOP + 7 * STEP - GAP;
  const labels = monthLabels(weeks);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} role="img" aria-label="GitHub contribution calendar">
      {weeks.map((week, x) => {
        const month = labels[x];
        return (
          <g key={x}>
            {month === null ? null : (
              <text x={x * STEP} y={label} fontSize={label} className="fill-faint font-mono">
                {MONTHS[month]}
              </text>
            )}
            {week.map((day, y) =>
              day ? (
                <rect
                  key={day.date}
                  x={x * STEP}
                  y={TOP + y * STEP}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  fill={FILL[level(day.count)]}
                >
                  <title>{`${day.count} contribution${day.count === 1 ? "" : "s"} · ${formatDate(day.date)}`}</title>
                </rect>
              ) : null,
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Last year of GitHub contributions as a heatmap, styled as a second panel under the card. */
export function GitHubActivity({ activity }: { activity: Activity }) {
  if (activity.days.length === 0) return null;
  const weeks = toWeeks(activity.days);
  const level = levels(activity.days);
  const last = activity.pushes[0];

  return (
    <section
      aria-labelledby="gh-title"
      className="mt-3 w-full max-w-[min(100%,420px)] animate-fade-in border border-line-strong bg-canvas/95 backdrop-blur-md sm:max-w-[440px]"
    >
      <a
        href={github.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2.5 border-b border-line-strong px-4 py-3 sm:px-6"
      >
        <GitHubIcon className="size-4 shrink-0 text-muted group-hover:text-fg" />
        <h2 id="gh-title" className="text-[14px] font-medium text-fg">
          GitHub activity
        </h2>
        <span className="ml-auto font-mono text-[11px] tabular-nums text-faint sm:text-[12px]">
          <span className="text-fg">{activity.total.toLocaleString("en-US")}</span> in the last year
        </span>
        <ArrowIcon className="size-3.5 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </a>

      <div className="px-4 pb-3 pt-3.5 sm:px-6">
        {/* Phones get the last 6 months so the cells stay readable. */}
        <Heatmap weeks={weeks.slice(-26)} level={level} label={9} className="block h-auto w-full sm:hidden" />
        <Heatmap weeks={weeks.slice(-53)} level={level} label={15} className="hidden h-auto w-full sm:block" />

        <div className="mt-3 flex items-center gap-3 font-mono text-[10.5px] text-faint">
          {last ? (
            <span className="min-w-0 truncate">
              Last push <span className="text-muted">{last.repo.split("/").pop()}</span> · {formatDate(last.at)}
            </span>
          ) : null}
          <span className="ml-auto flex shrink-0 items-center gap-1" aria-hidden>
            Less
            {FILL.map((f) => (
              <span key={f} className="size-2.5 rounded-[2px]" style={{ background: f }} />
            ))}
            More
          </span>
        </div>
      </div>
    </section>
  );
}
