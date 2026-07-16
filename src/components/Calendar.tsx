"use client";

import { useEffect, useMemo, useState } from "react";
import { getSupabase, expandBusyDays, toISODate } from "@/lib/supabase";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

/** Griglia dei giorni del mese, con padding per iniziare da lunedì. */
export function monthGrid(year: number, month: number) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // 0 = lunedì
  const start = new Date(year, month, 1 - lead);
  const cells: { date: Date; inMonth: boolean }[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    cells.push({ date: d, inMonth: d.getMonth() === month });
  }
  return cells;
}

/** Nome del mese nella lingua richiesta, es. "luglio 2026". */
export function monthTitle(lang: string, year: number, month: number): string {
  const s = new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(
    new Date(year, month, 1)
  );
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Iniziali dei giorni della settimana (lun→dom) nella lingua richiesta. */
export function weekDays(lang: string): string[] {
  const fmt = new Intl.DateTimeFormat(lang, { weekday: "short" });
  // 5 gennaio 2026 è un lunedì
  return Array.from({ length: 7 }, (_, i) => {
    const s = fmt.format(new Date(2026, 0, 5 + i)).replace(".", "");
    return s.charAt(0).toUpperCase() + s.slice(1);
  });
}

export default function Calendar({ lang }: { lang: Lang }) {
  const t = getDict(lang).availability;
  const today = useMemo(() => new Date(), []);
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [busy, setBusy] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<"loading" | "ok" | "unconfigured" | "error">("loading");

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setStatus("unconfigured");
      return;
    }
    // legge SOLO le date (la RLS/grant lato Supabase espone solo questi campi)
    supabase
      .from("bookings")
      .select("start_date,end_date")
      .then(({ data, error }) => {
        if (error) {
          setStatus("error");
        } else {
          setBusy(expandBusyDays(data ?? []));
          setStatus("ok");
        }
      });
  }, []);

  const cells = useMemo(() => monthGrid(year, month), [year, month]);
  const todayISO = toISODate(today);

  function move(delta: number) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }

  return (
    <div>
      <div className="calendar">
        <div className="calendar-head">
          <h2>{monthTitle(lang, year, month)}</h2>
          <div className="cal-nav">
            <button onClick={() => move(-1)} aria-label={t.prevMonth}>←</button>
            <button onClick={() => move(1)} aria-label={t.nextMonth}>→</button>
          </div>
        </div>
        <div className="calendar-grid">
          {weekDays(lang).map((d) => (
            <span key={d} className="cal-dow">{d}</span>
          ))}
          {cells.map(({ date, inMonth }) => {
            const iso = toISODate(date);
            const classes = [
              "cal-day",
              inMonth ? "" : "out",
              busy.has(iso) ? "busy" : "",
              iso === todayISO ? "today" : "",
              iso < todayISO ? "past" : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <span
                key={iso}
                className={classes}
                aria-label={`${iso}: ${busy.has(iso) ? t.busy : t.free}`}
              >
                {date.getDate()}
              </span>
            );
          })}
        </div>
      </div>

      <div className="cal-legend">
        <span><i className="busy-swatch" /> {t.busy}</span>
        <span><i /> {t.free}</span>
      </div>

      {status === "loading" && <p className="cal-status">{t.loading}</p>}
      {status === "unconfigured" && <p className="cal-status">{t.unconfigured}</p>}
      {status === "error" && <p className="cal-status">{t.error}</p>}
    </div>
  );
}
