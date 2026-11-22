"use client";

import { profile } from "@/data/profile";
import { ageAt } from "@/lib/age";
import { useNow } from "@/lib/useNow";

const [, BIRTH_M, BIRTH_D] = profile.birthDate.split("-");

/** Age, birthday with countdown, location. */
export function Telemetry() {
  const now = useNow(60_000);
  const age = now === null ? null : ageAt(new Date(now));

  return (
    <dl className="border-b border-line-strong text-[14px]">
      <Row label="Age">
        <span className="text-fg">{age ? `${age.years} years` : "··"}</span>
      </Row>
      <Row label="Birthday">
        <span className="text-fg">
          {BIRTH_D}.{BIRTH_M}
        </span>
        <span className="ml-3 font-mono text-[11.5px] tabular-nums text-faint">
          {age ? (age.isBirthday ? "today" : `T−${age.daysToNext}d`) : ""}
        </span>
      </Row>
      <Row label="Based in">
        <span className="text-fg">{profile.location}</span>
      </Row>
    </dl>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline border-b border-line px-4 py-2.5 last:border-b-0 sm:px-6">
      <dt className="w-24 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-faint sm:w-28 sm:tracking-[0.16em]">{label}</dt>
      <dd className="flex min-w-0 items-baseline">{children}</dd>
    </div>
  );
}
