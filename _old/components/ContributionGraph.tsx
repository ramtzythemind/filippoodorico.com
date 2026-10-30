import type { Contributions } from "@/lib/github";

/** Scala menta: dal quasi invisibile al pieno, come il grafico di GitHub. */
const LEVEL_COLORS = [
  "rgba(255,255,255,0.05)",
  "rgba(78,240,176,0.22)",
  "rgba(78,240,176,0.45)",
  "rgba(78,240,176,0.7)",
  "#4ef0b0",
];

const CELL = 11;
const GAP = 3;

export default function ContributionGraph({ data }: { data: Contributions }) {
  const width = data.weeks.length * (CELL + GAP);
  const height = 7 * (CELL + GAP);

  return (
    <div className="mt-4 rounded-3xl border border-line bg-surface p-6 md:p-8">
      <div className="flex items-center justify-between">
        <p className="kicker">Contributions</p>
        <p className="font-mono text-xs text-muted tabular-nums">
          {data.total.toLocaleString("en")} in the last year
        </p>
      </div>
      <div className="mt-5 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label={`${data.total} contributions in the last year`}
        >
          {data.weeks.map((week, wi) =>
            week.map((day) => (
              <rect
                key={day.date}
                x={wi * (CELL + GAP)}
                y={new Date(day.date).getUTCDay() * (CELL + GAP)}
                width={CELL}
                height={CELL}
                rx={2.5}
                fill={LEVEL_COLORS[day.level]}
              >
                <title>{`${day.count} on ${day.date}`}</title>
              </rect>
            )),
          )}
        </svg>
      </div>
    </div>
  );
}
