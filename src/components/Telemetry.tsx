"use client";

import { profile } from "@/data/profile";
import { ageAt } from "@/lib/age";
import { useNow } from "@/lib/useNow";

const [, BIRTH_M, BIRTH_D] = profile.birthDate.split("-");

/** Scheda tecnica: età (con quella "esatta" che scorre), compleanno, base. */
export function Telemetry() {
  const now = useNow(50);
  const age = now === null ? null : ageAt(new Date(now));

  return (
    <dl className="border-t border-line text-[14px]">
      <Row label="Età">
        <span className="text-fg">{age ? `${age.years} anni` : "··"}</span>
        <span className="ml-3 font-mono text-[11.5px] tabular-nums text-faint">
          {age ? age.exact.toFixed(8) : ""}
        </span>
      </Row>
      <Row label="Compleanno">
        <span className="text-fg">
          {BIRTH_D}.{BIRTH_M}
        </span>
        <span className="ml-3 font-mono text-[11.5px] tabular-nums text-faint">
          {age ? (age.isBirthday ? "oggi" : `T−${age.daysToNext}g`) : ""}
        </span>
      </Row>
      <Row label="Base">
        <span className="text-fg">{profile.location}</span>
      </Row>
    </dl>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline border-b border-line py-2.5">
      <dt className="w-28 shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{label}</dt>
      <dd className="flex min-w-0 items-baseline">{children}</dd>
    </div>
  );
}
