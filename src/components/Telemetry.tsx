"use client";

import { ageAt } from "@/lib/age";
import { useNow } from "@/lib/useNow";

/** Età, età "esatta" che scorre in tempo reale e countdown al compleanno. */
export function Telemetry() {
  const now = useNow(50);
  const age = now === null ? null : ageAt(new Date(now));

  return (
    <dl className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-white/[0.025]">
      <Stat label="Età" value={age ? String(age.years) : "··"} unit="anni" />
      <Stat
        label="In orbita da"
        value={age ? age.exact.toFixed(7) : "··"}
        unit="anni"
        small
      />
      <Stat
        label="Prossimo giro"
        value={age ? (age.isBirthday ? "Oggi!" : `T−${age.daysToNext}`) : "··"}
        unit={age?.isBirthday ? "buon compleanno 🎂" : "giorni"}
      />
    </dl>
  );
}

function Stat({
  label,
  value,
  unit,
  small,
}: {
  label: string;
  value: string;
  unit: string;
  small?: boolean;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 px-3 py-3">
      <dt className="font-mono text-[9px] uppercase tracking-[0.08em] whitespace-nowrap text-faint">{label}</dt>
      <dd
        className={`font-mono tabular-nums leading-none text-fg ${small ? "pt-1 text-[12.5px]" : "text-xl"}`}
      >
        {value}
      </dd>
      <dd className="truncate text-[11px] text-muted">{unit}</dd>
    </div>
  );
}
