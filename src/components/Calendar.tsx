"use client";

import { useEffect, useMemo, useState } from "react";
import { getSupabase, expandBusyDays, toISODate } from "@/lib/supabase";

const DOW = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
const MONTHS = [
  "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
  "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre",
];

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

export default function Calendar() {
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
          <h2>
            {MONTHS[month]} {year}
          </h2>
          <div className="cal-nav">
            <button onClick={() => move(-1)} aria-label="Mese precedente">←</button>
            <button onClick={() => move(1)} aria-label="Mese successivo">→</button>
          </div>
        </div>
        <div className="calendar-grid">
          {DOW.map((d) => (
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
                aria-label={`${iso}: ${busy.has(iso) ? "occupato" : "libero"}`}
              >
                {date.getDate()}
              </span>
            );
          })}
        </div>
      </div>

      <div className="cal-legend">
        <span><i className="busy-swatch" /> Occupato</span>
        <span><i /> Libero</span>
      </div>

      {status === "loading" && <p className="cal-status">Carico le disponibilità…</p>}
      {status === "unconfigured" && (
        <p className="cal-status">
          Calendario non ancora collegato — configura Supabase per vedere le date occupate.
        </p>
      )}
      {status === "error" && (
        <p className="cal-status">Impossibile caricare le disponibilità in questo momento.</p>
      )}
    </div>
  );
}
